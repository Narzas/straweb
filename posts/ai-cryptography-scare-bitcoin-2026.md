---
title: AI가 암호를 깼다는 소문, 비트코인은 정말 위험할까
date: 2026-12-09T10:00:00+09:00
cover: /images/crypto/ai-crypto-scare-thumbnail.svg
description: NSA의 양자내성암호 전환 권고와 AI 기업들의 암호 취약점 발견 소식에 비트코인이 하루 12% 빠졌습니다. 공식 발표를 기준으로 확인된 사실과 소문을 나누고, 비트코인 보유자가 알아둘 점을 정리했습니다.
category: 정보
tags: [비트코인, 양자컴퓨터, 양자내성암호, NSA, 앤트로픽, 오픈AI, 암호화폐, 보안]
---

지난주 코인 커뮤니티 분위기는 거의 재난 수준이었다.

"AI가 RSA를 깼다", "비트코인 개인키도 곧 뚫린다" 같은 글이 하루에도 수십 개씩 올라왔다. 실제로 비트코인은 12월 3일 하루에만 12% 넘게 빠졌고, 5일에는 장중 **41,334달러**까지 내려갔다. 작년 10월 찍었던 12만 6천 달러대 고점의 3분의 1 수준이다.

![비트코인 일별 종가 차트, 2026년 11월 9일부터 12월 9일까지](/images/crypto/btc-dec-2026-chart.svg)
<p class="img-source">자료: CoinGecko 일별 가격 (한국시간 기준으로 직접 작성)</p>

나도 처음엔 그냥 공포 장세에 소문이 붙은 거라고 생각했다. 그런데 하나씩 찾아보니 소문은 과장됐지만, 그렇다고 아무 일도 없었던 건 아니었다. 정부 기관, AI 회사, 비트코인 개발자들이 실제로 움직이고 있다.

그래서 이번 글은 **공식 발표에 나온 말만 가지고** 무슨 일이 있었는지 정리해봤다.

---

## 2주 동안 무슨 일이 있었나

![11월 30일부터 12월 7일까지 주요 사건 타임라인](/images/crypto/ai-crypto-timeline.svg)

흐름을 보면 사건이 하나가 아니라 여러 개가 겹쳤다. 이게 공포를 키운 이유이기도 하다.

### 시작은 앤트로픽의 격자 암호 논문

11월 30일 앤트로픽이 논문 4편을 공개했다. 내부의 미공개 Claude 모델로 **격자 기반 암호**를 공격하는 양자 알고리즘을 찾았다는 내용이었다.

격자 암호는 지금 쓰는 암호가 아니라, 양자컴퓨터 시대를 대비해 미국 표준기술연구소(NIST)가 정한 **차세대 표준**(ML-KEM, ML-DSA)이다. 미래를 지키려고 만든 자물쇠에 흠이 있다는 얘기라서 업계가 술렁였다.

다만 암호학자 21명으로 구성된 검토 그룹(CIRG)의 결론은 차분했다.

> 공격은 진짜다. 하지만 표준에서 실제로 쓰는 설정에서는 기존에 알려진 공격보다 오히려 느리다.

이들은 공격 비용을 **천문학적**(galactic)이라고 표현했다. 당장 쓸 수 있는 공격이 아니라는 뜻이다. 그리고 이 논문은 비트코인이 쓰는 암호와는 종류가 다르다.

### 12월 2일, NSA가 움직였다

진짜 불을 붙인 건 미국 국가안보국(NSA)이었다. 국가안보 시스템 운영자들에게 양자내성암호 전환을 **즉시 가속하라**는 권고를 냈는데, 그 근거로 AI 기업들을 언급했다.

> 프런티어 AI 기업들이 최근의 발견을 미국 정부에 책임감 있게 공개했다. 이 위협은 기존의 양자컴퓨팅 우려와 함께 암호 시스템에 상당한 위협이 된다.

같은 날 백악관 국가사이버국장실, NSA, 사이버보안국(CISA)은 공동성명에서 이렇게 덧붙였다.

> 해당 기업들과 협의한 현재 평가로는, 최근 AI 발전이 암호에 **즉각적이고 광범위한 위협**이 되지는 않는다.

위협은 있는데 당장은 아니다, 대신 서둘러라. 이 애매한 메시지가 시장에는 최악의 형태로 전달됐다. 아마존, 애플, 구글, 마이크로소프트 같은 대형 기술 기업들까지 정부 권고를 지지한다고 발표하면서 다음 날 비트코인이 무너졌다.

### 12월 5일, 오픈AI와 앤트로픽의 공동성명

시장이 바닥을 친 날, 두 회사가 공동성명을 냈다.

> 미공개 모델을 테스트하던 중 양사 연구진이 각각 인터넷을 보호하는 일부 암호에서 약점을 발견했다. 이 발견은 NIST의 양자내성 표준에는 영향을 주지 않으며, **대중에게 즉각적인 위협이 아니다.**

두 회사는 자체 시스템의 양자내성암호 전환 일정을 **수년 뒤에서 2027년 상반기로 앞당긴다**고 밝혔다. 그리고 이번 발견은 앤트로픽의 격자 논문과는 **별개**라고 선을 그었다.

어떤 암호에서 약점이 나왔는지는 끝내 공개하지 않았다. 발견 내용은 접근을 제한했고 방법도 공개하지 않겠다고 했다. 이 성명 이후 비트코인은 하루 만에 8% 정도 반등했다.

---

## "RSA가 깨졌다"는 소문은 사실일까

결론부터 말하면 **확인된 사실이 아니다.**

파이낸셜타임스는 AI 기업들이 정부에 알린 내용이 RSA-2048을 깬 것은 아니라고 보도했다. 그리고 비트코인은 애초에 RSA를 쓰지 않는다.

문제는 그 다음이다. 그럼 어떤 암호냐는 질문에는 아무도 답하지 않았다. 대신 몇 가지 신호가 있다.

| 암호 | 어디에 쓰이나 | 이번 이슈와의 관계 |
|---|---|---|
| RSA-2048 | 오래된 웹 인증서, 이메일 등 | 깨졌다는 소문은 FT 보도로 부인됨 |
| P-256 타원곡선 | 웹사이트 HTTPS 인증서 | 크롬이 2027년 3월부터 CA 키 신뢰 중단 예고 |
| secp256k1 타원곡선 | **비트코인, 이더리움 서명** | 공격 사례 없음, 개발자들은 신뢰가 흔들린다고 언급 |
| ML-KEM, ML-DSA (격자) | 차세대 양자내성 표준 | 앤트로픽 논문의 대상, 실제 비용은 비현실적 |

눈에 띄는 건 구글이다. 12월 3일 크롬 보안팀은 **2027년 3월 15일부터 P-256 타원곡선을 쓰는 인증기관 키를 더 이상 신뢰하지 않겠다**고 발표했다. P-256이 깨졌다고 말하진 않았고, AI 기업들의 발견과 관련이 있는지도 밝히지 않았다. 그래도 타이밍이 타이밍이라 사람들이 연결 지을 수밖에 없었다.

P-256과 비트코인의 secp256k1은 같은 타원곡선 계열이지만 **서로 다른 곡선**이다. 하나가 문제라고 다른 하나도 자동으로 문제가 되는 건 아니다. 그렇다고 완전히 남의 일이라고 말하기도 어렵다. 이게 지금 상황이 애매한 이유다.

---

## 비트코인 개발자들은 어떻게 반응했나

NSA 발표 다음 날인 12월 3일, 피터 윌레, 맷 코랄로 등 비트코인 핵심 개발자 9명이 개인 자격으로 공동성명을 냈다.

> 비트코인에서 양자내성 서명을 쓸 수 있게 하는 것을 **최우선 과제**로 삼겠다. 구체적인 공격은 알지 못하고 비공개 정보도 없지만, 지금이 행동할 때라고 생각한다.

**2027년 1월 말까지** 새 서명 방식, 비트코인 스크립트 적용 방법, 새로운 출력 유형에 대한 제안서 초안을 내놓겠다는 계획이다.

12월 7일 무렵에는 실제 초안이 나왔다. 해시 기반 서명인 **SHRINCS**를 중심에 두고, P-521 타원곡선을 보조 경로로 붙였다. 이 보조 경로가 뚫리면 자동으로 막히도록 하는 장치까지 넣은 구조다. 이 제안서에 들어간 문장 하나가 꽤 무겁게 읽힌다.

> 비트코인은 몇 가지 암호학적 가정 위에 만들어졌고, 그중 하나도 빠진 적이 없다. 그런데 그 가정 중 하나인 **secp256k1의 이산로그 문제에 대한 신뢰가 오늘날 흔들리는 것 같다.**

블랙록, 피델리티 디지털 애셋, 코인베이스, 스트래티지가 참여한 비트코인 보안 컨소시엄도 지지를 표명했다.

다만 1월 말은 **초안 마감일**이지 적용일이 아니다. 세그윗과 탭루트도 제안부터 활성화까지 각각 2년 정도 걸렸다. 비트코인은 업그레이드에 전체 합의가 필요해서 빨라도 몇 년 단위로 봐야 한다.

---

## 내 비트코인은 괜찮을까

솔직히 말하면 **지금 당장 코인이 털린다는 증거는 없다.** 정부도, AI 회사도, 비트코인 개발자도 모두 같은 말을 했다. 다만 시간이 생각보다 짧을 수 있으니 미리 준비하자는 분위기다.

양자 공격이 현실이 됐을 때 가장 먼저 위험한 건 **공개키가 이미 체인에 드러난 코인**이다.

![전체 비트코인 중 공개키가 드러난 비율](/images/crypto/btc-key-exposure.svg)
<p class="img-source">자료: <a href="https://arxiv.org/pdf/2606.14484" target="_blank" rel="noopener noreferrer">Quantum Horizon (arXiv 2606.14484)</a>, <a href="https://bitcoin.org/bip/361/" target="_blank" rel="noopener noreferrer">BIP-361</a></p>

비트코인 주소는 보통 공개키를 해시해서 만든다. 그래서 한 번도 돈을 보낸 적 없는 주소는 공개키가 숨어 있다. 그런데 그 주소에서 한 번 출금하면 공개키가 기록에 남고, 같은 주소를 계속 쓰면 그 상태로 코인이 쌓인다.

BIP-361 제안서는 2026년 3월 기준 **전체 비트코인의 34% 이상**이 공개키가 드러난 상태라고 추산했다. 사토시 시절 초기 주소에 묶인 170만 개 정도는 주인이 옮길 수도 없다.

그래서 개인이 할 수 있는 건 생각보다 단순하다.

- **시드 문구를 새로 만들 필요는 없다.** 개발자 머치(Murch)는 시드 문구에서 키를 만드는 과정은 해시를 쓰기 때문에 양자 관련 우려가 없다고 설명했다.
- **주소를 재사용하지 말자.** 개인 지갑을 쓴다면 받을 때마다 새 주소를 쓰는 게 기본이다. 요즘 지갑은 대부분 자동으로 새 주소를 만들어준다.
- **거래소에 보관 중이라면** 주소 관리는 거래소 몫이다. 업그레이드가 나오면 거래소가 따라가게 된다.
- **"양자내성 지갑으로 옮겨야 한다"는 연락은 일단 의심하자.** 공포 장세에는 이런 이름을 단 피싱이 꼭 나온다. 실제 업그레이드는 아직 제안서 단계라 지금 옮길 곳 자체가 없다.

---

## 마무리

정리하면 이렇다.

**RSA가 깨졌다는 건 소문이다.** 앤트로픽 논문은 비트코인과 다른 종류의 암호를 다뤘고, 그마저도 현실적인 공격은 아니다. 하지만 **AI 기업들이 어떤 암호에서 약점을 찾았는지는 아직 아무도 모른다.** 그 공백을 정부 기관과 구글, 비트코인 개발자들의 빠른 움직임이 채우면서 시장이 겁을 먹었다.

개인 입장에서 지금 할 일은 많지 않다. 주소 재사용을 피하고, 수상한 연락을 걸러내고, 1월 말 나올 제안서 초안을 지켜보면 된다.

시장 지표는 이 블로그의 [크립토 브리핑](/crypto)에서 매시간 업데이트하고 있다. 공포탐욕지수가 한 자릿수까지 내려간 요즘 같은 장에서는 가격보다 이런 흐름을 같이 보는 게 마음이 편했다.

이 글은 투자 조언이 아니며, 상황이 빠르게 바뀌고 있어서 새 발표가 나오면 내용을 업데이트할 예정이다.

---

**참고한 자료**

- [Joint statement from OpenAI and Anthropic on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/) (OpenAI, 12월 5일)
- [NSA pushes post-quantum cryptography, but quantum computers not the cause](https://www.theregister.com/security/2026/12/02/nsa-pushes-post-quantum-cryptography-but-quantum-computers-not-the-cause/5314095) (The Register)
- [NSA Urges Immediate Post-Quantum Migration After Undisclosed AI Cryptography Discoveries](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html) (The Hacker News)
- [Anthropic Lattice Attack: What It Means for ML-KEM](https://postquantum.com/post-quantum/anthropic-lattice-attack-ml-kem/) (PostQuantum)
- [Google Chrome to block ECDSA P-256 CA certs amid cryptography warnings](https://www.bleepingcomputer.com/news/security/google-chrome-to-block-ecdsa-p-256-ca-certs-amid-cryptography-warnings/) (BleepingComputer)
- [OpenAI, Anthropic say their nonpublic cryptography research presents no immediate threat](https://cyberscoop.com/anthropic-openai-cryptography-weaknesses-post-quantum-migration/) (CyberScoop)
- [Bitcoin Developers Prioritize Post-Quantum Signatures](https://bitcoinmagazine.com/news/bitcoin-developers-post-quantum-signatures) (Bitcoin Magazine)
- [Bitcoin developers detail post-quantum upgrade](https://www.theblock.co/news/ecosystems/2026-12-08-bitcoin-developers-post-quantum-upgrade-proposal-451186) (The Block)
- [BIP 361: Post Quantum Migration and Legacy Signature Sunset](https://bitcoin.org/bip/361/)
