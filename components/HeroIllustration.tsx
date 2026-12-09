const STARS = [
  [420, 26, 1.2], [486, 58, 0.9], [552, 22, 1.1], [846, 30, 1.3], [902, 66, 0.9],
  [958, 44, 1.1], [326, 62, 0.9], [214, 74, 1.1], [120, 66, 0.9], [640, 46, 0.8],
  [-60, 70, 1.1], [-170, 52, 0.9], [-290, 78, 1.2], [-410, 56, 0.9], [-500, 80, 1.1],
];

// [x, y, width, height] — 야경 실루엣 (x < 0은 넓은 화면에서만 보이는 왼쪽 연장부)
const BUILDINGS = [
  [-520, 156, 44, 94], [-470, 184, 50, 66], [-414, 136, 36, 114], [-372, 172, 54, 78],
  [-312, 148, 40, 102], [-266, 186, 46, 64], [-214, 130, 34, 120], [-174, 166, 52, 84],
  [-116, 190, 44, 60], [-66, 144, 38, 106], [-22, 178, 20, 72],
  [0, 168, 46, 82], [52, 138, 38, 112], [96, 182, 52, 68], [154, 124, 34, 126],
  [194, 160, 48, 90], [248, 188, 42, 62], [296, 146, 40, 104], [342, 176, 56, 74],
  [404, 132, 36, 118], [446, 170, 50, 80], [842, 150, 44, 100], [892, 118, 36, 132],
  [934, 164, 66, 86],
];

// 빌딩 불빛 — 고정 패턴이라 렌더마다 같은 결과
const WINDOWS = BUILDINGS.flatMap(([x, y, w, h], b) =>
  Array.from({ length: Math.floor(h / 18) }, (_, row) =>
    Array.from({ length: Math.floor(w / 12) }, (_, col) => ({
      x: x + 6 + col * 12,
      y: y + 8 + row * 18,
      lit: (b * 7 + row * 5 + col * 3) % 5 === 0,
    })),
  ).flat(),
).filter((win) => win.lit);

const TREND = "M-520 196 L-440 216 L-360 204 L-280 222 L-200 206 L-120 224 L-60 208 L0 214 L60 202 L118 208 L176 180 L236 188 L296 150 L352 160 L412 112 L470 124";

// [open, close, high, low] — 모니터 차트 (y 좌표, 작을수록 위)
const CANDLES = [
  [176, 166, 160, 182], [166, 172, 160, 178], [172, 158, 152, 176], [158, 148, 142, 164],
  [148, 154, 144, 160], [154, 138, 132, 158], [138, 128, 120, 144], [128, 134, 122, 142],
  [134, 116, 108, 138], [116, 106, 98, 120], [106, 112, 100, 118], [112, 94, 86, 116],
];

// [x, y, width, color] — 모니터 코드 라인
const CODE_LINES: [number, number, number, string][] = [
  [538, 88, 36, "#818cf8"], [578, 88, 44, "#34d399"],
  [548, 102, 62, "#94a3b8"],
  [548, 116, 28, "#22d3ee"], [580, 116, 34, "#fbbf24"],
  [558, 130, 52, "#94a3b8"],
  [558, 144, 30, "#34d399"], [592, 144, 20, "#fb7185"],
  [548, 158, 44, "#94a3b8"],
  [538, 172, 16, "#818cf8"],
  [538, 186, 58, "#475569"],
];

const SPRITE = ["..XX.XX..", ".XXXXXXX.", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."];

export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 40 1000 260"
      preserveAspectRatio="xMaxYMax meet"
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-trend-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0d1117" />
        </linearGradient>
      </defs>

      {/* 하늘 */}
      <ellipse cx="670" cy="140" rx="340" ry="190" fill="url(#hero-glow)" />
      {STARS.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#cbd5e1" opacity="0.6" />
      ))}
      <circle cx="930" cy="76" r="20" fill="#e2e8f0" opacity="0.85" />
      <circle cx="938" cy="70" r="18" fill="#161b22" />

      {/* 야경 */}
      {BUILDINGS.map(([x, y, w, h]) => (
        <rect key={x} x={x} y={y} width={w} height={h} fill="#1c2636" />
      ))}
      {WINDOWS.map((win) => (
        <rect key={`${win.x}-${win.y}`} x={win.x} y={win.y} width="5" height="7" fill="#fbbf24" opacity="0.55" />
      ))}

      {/* 상승 추세선 */}
      <path d={`${TREND} L470 250 L-520 250 Z`} fill="url(#hero-trend-fill)" />
      <path d={TREND} fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="470" cy="124" r="4" fill="#34d399" />

      {/* 책상 */}
      <rect x="-600" y="250" width="1600" height="50" fill="url(#hero-desk)" />
      <rect x="-600" y="250" width="1600" height="1.5" fill="#475569" opacity="0.7" />

      {/* 책 */}
      <rect x="318" y="238" width="104" height="12" rx="2" fill="#6366f1" />
      <rect x="326" y="226" width="88" height="12" rx="2" fill="#0d9488" />
      <rect x="322" y="214" width="96" height="12" rx="2" fill="#e11d48" opacity="0.85" />
      <rect x="334" y="218" width="44" height="2" fill="#fecdd3" opacity="0.7" />

      {/* 머그컵 */}
      <path d="M448 192 q-8 -10 0 -18 q8 -8 0 -18" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M468 192 q-8 -10 0 -18 q8 -8 0 -18" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <path d="M484 212 h10 a11 11 0 0 1 0 22 h-10" fill="none" stroke="#cbd5e1" strokeWidth="5" />
      <path d="M436 200 h50 v42 a8 8 0 0 1 -8 8 h-34 a8 8 0 0 1 -8 -8 z" fill="#e2e8f0" />
      <rect x="436" y="200" width="50" height="6" fill="#78350f" />

      {/* 모니터 */}
      <rect x="656" y="222" width="30" height="22" fill="#334155" />
      <rect x="616" y="244" width="110" height="6" rx="3" fill="#475569" />
      <rect x="522" y="66" width="298" height="158" rx="8" fill="#334155" />
      <rect x="530" y="74" width="282" height="142" rx="3" fill="#0b1220" />
      {CODE_LINES.map(([x, y, w, color]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="5" rx="2.5" fill={color} opacity="0.9" />
      ))}
      <rect x="632" y="82" width="1" height="126" fill="#1e293b" />
      {[100, 130, 160, 190].map((y) => (
        <rect key={y} x="644" y={y} width="160" height="1" fill="#1e293b" />
      ))}
      {CANDLES.map(([open, close, high, low], i) => {
        const x = 650 + i * 13;
        const up = close < open;
        const color = up ? "#34d399" : "#fb7185";
        return (
          <g key={x}>
            <rect x={x + 3} y={high} width="1.5" height={low - high} fill={color} />
            <rect x={x} y={Math.min(open, close)} width="7.5" height={Math.abs(open - close)} fill={color} />
          </g>
        );
      })}

      {/* 레트로 게임기 */}
      <rect x="842" y="184" width="118" height="66" rx="10" fill="#cbd5e1" />
      <rect x="842" y="240" width="118" height="10" rx="5" fill="#94a3b8" />
      <rect x="870" y="192" width="62" height="42" rx="3" fill="#0f172a" />
      {SPRITE.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "X" ? (
            <rect key={`${x}-${y}`} x={888 + x * 3} y={204 + y * 3} width="3" height="3" fill="#fb7185" />
          ) : null,
        ),
      )}
      <rect x="854" y="208" width="6" height="18" rx="1" fill="#334155" />
      <rect x="848" y="214" width="18" height="6" rx="1" fill="#334155" />
      <circle cx="944" cy="222" r="4" fill="#6366f1" />
      <circle cx="952" cy="212" r="4" fill="#818cf8" />
    </svg>
  );
}
