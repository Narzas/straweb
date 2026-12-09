import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { rateLimit, getIp } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

const disabled = () =>
  !siteConfig.features.guestbook && NextResponse.json({ error: "Not found" }, { status: 404 });

const BLOCKED = [
  // 욕설
  "씨발","시발","ㅅㅂ","개새끼","개색끼","새끼","놈","년","미친","미친놈","미친년",
  "병신","ㅂㅅ","지랄","꺼져","죽어","죽어라","뒤져","뒤져라","꼴통","찐따","바보",
  "멍청","등신","존나","좆","좆같","ㅈ같","개좆","개년","개놈","개씨","쓰레기",
  "창녀","보지","자지","섹스","섹쓰","성교","강간","윤간","변태",
  // 야한 단어
  "야동","야설","포르노","porn","sex","섹","av","ㅅㅔㄱ스",
  "가슴","음란","음부","항문","페니스","클리토","오르가","자위","딸딸","떡",
];

function containsBlocked(text: string): boolean {
  const lower = text.toLowerCase().replace(/\s/g, "");
  return BLOCKED.some((w) => lower.includes(w.toLowerCase()));
}

function maskIp(ip: string | null): string {
  if (!ip) return "xxx";
  const parts = ip.split(".");
  if (parts.length !== 4) return "xxx";
  return `${parts[0]}.*.*.${parts[3]}`;
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

const PAGE_SIZE = 10;

export async function GET(req: NextRequest) {
  const off = disabled();
  if (off) return off;
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = createServiceClient();
  const { data, count, error } = await supabase
    .from("guestbook")
    .select("id, author, message, created_at, ip", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const masked = (data ?? []).map((row) => ({
    ...row,
    ip: maskIp(row.ip),
  }));

  return NextResponse.json(
    { data: masked, total: count ?? 0, page, totalPages: Math.ceil((count ?? 0) / PAGE_SIZE) },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } }
  );
}

export async function POST(req: NextRequest) {
  const off = disabled();
  if (off) return off;
  // Rate limit: IP당 10분에 5개
  const ip = getIp(req);
  if (!rateLimit(`guestbook:${ip}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }
  const author = (body.author as string | undefined)?.trim();
  const message = (body.message as string | undefined)?.trim();

  if (!author || !message) {
    return NextResponse.json({ error: "이름과 내용을 입력해 주세요." }, { status: 400 });
  }
  if (author.length > 20) {
    return NextResponse.json({ error: "이름은 20자 이하로 입력해 주세요." }, { status: 400 });
  }
  if (message.length > 200) {
    return NextResponse.json({ error: "내용은 200자 이하로 입력해 주세요." }, { status: 400 });
  }
  if (containsBlocked(author) || containsBlocked(message)) {
    return NextResponse.json({ error: "부적절한 표현이 포함되어 있습니다." }, { status: 400 });
  }

  const clientIp = getClientIp(req);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("guestbook")
    .insert({ author, message, ip: clientIp })
    .select("id, author, message, created_at, ip")
    .single();

  if (error) {
    return NextResponse.json({ error: "방명록 저장에 실패했습니다." }, { status: 500 });
  }

  return NextResponse.json({ ...data, ip: maskIp(data.ip) }, { status: 201 });
}
