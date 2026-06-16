import type { Profile } from "./storage";

export type CoachTurn = {
  ai: string;
  placeholder?: string;
  done?: boolean;
};

export function openingMessage(profile: Profile | null): string {
  const name = profile?.name?.trim() || "어머니";
  return `안녕하세요 ${name}님 — 저는 ${name}님의 AI 창업 코치예요. 🌱
오늘은 ${name}님이 가진 경험을 "팔 수 있는 작은 오퍼"로 바꾸는 짧은 진단을 해볼게요.

먼저 두 가지만 알려주세요. **한국에서 어떤 일을 하셨거나, 지금 가장 자신 있는 게 뭐예요?**`;
}

export function nextTurn(
  step: number,
  userMsg: string,
  profile: Profile | null,
): CoachTurn {
  const name = profile?.name?.trim() || "어머니";
  const u = userMsg.trim();

  if (step === 0) {
    return {
      ai: `좋아요. "${truncate(u, 40)}" — 그 안에 분명히 가치가 있어요. 💡

그럼 두 번째 질문이에요.
**미국에 오신 후로, 주변 분들이 자주 ${name}님께 물어보거나 부탁한 게 있었나요?**
(예: 학교 입학, 영어, 비자, 음식, 육아, 친구 만들기 등)`,
      placeholder: "주변에서 자주 들었던 질문이나 부탁…",
    };
  }

  if (step === 1) {
    return {
      ai: `오, 그게 바로 ${name}님의 **숨겨진 시장 신호**예요. 사람들이 자주 묻는다는 건 — 이미 그 문제로 돈을 낼 의향이 있다는 뜻이거든요.

마지막 한 가지만요.
**작은 비즈니스를 시작하는 데 가장 망설여지는 이유는 뭐예요?**
(시간 / 자신감 / 돈 / 가족 반응 / 영어 / 모르겠음 — 솔직하게)`,
      placeholder: "가장 망설여지는 이유…",
    };
  }

  if (step === 2) {
    return {
      ai: makeOfferCard(name, profile),
      done: true,
    };
  }

  return {
    ai: `좋은 질문이에요. 지금은 데모 버전이라 — 진짜 코치는 6주 코호트에서 매일 함께 갑니다.
**"📝 신청"** 탭에서 무료 진단을 신청하시면 더 깊은 대화를 이어갈게요.`,
  };
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}

function makeOfferCard(name: string, profile: Profile | null): string {
  const exp = profile?.experience?.trim() || "당신의 경험";
  return `${name}님 — 짧은 대화만으로도 이 정도 그림이 나와요.

━━━━━━━━━━━━━━━━━
🎯 **첫 오퍼 후보**
"미국에 사는 한인 부모를 위한 1:1 ${guessNiche(exp)} 컨설팅"

💰 **첫 테스트 가격**: $49 – $99 (1시간 세션)

👥 **첫 5명 고객 찾을 곳**
  · 카카오톡 학부모 단톡방
  · 지역 한국학교 / 한인 교회 엄마 모임
  · 인스타그램 한인 맘 커뮤니티

⚡ **지금 15분 안에 할 일**
  · 카톡에서 "혹시 도움 필요한 분 계실까요?" 한 줄 메시지
  · 관심 보이는 분 1명에게 무료 30분 상담 제안
━━━━━━━━━━━━━━━━━

이게 ${name}님의 **첫 번째 작은 시도**예요. 큰 사업이 아니라, 단 한 명의 고객.

6주 코호트에서는 이 한 줄을 — 진짜 첫 결제까지 함께 갑니다. 무료 진단 받아보실래요?`;
}

function guessNiche(experience: string): string {
  const e = experience.toLowerCase();
  if (/교사|선생|teacher|education|튜터|강의|학원/.test(e)) return "학교 적응 / 학습";
  if (/요리|음식|food|cook|베이킹|반찬/.test(e)) return "한식 / 홈쿠킹";
  if (/디자인|design|art|미술|일러스트/.test(e)) return "브랜딩 / 디자인";
  if (/육아|아이|키즈|baby|kid/.test(e)) return "엄마-아이";
  if (/뷰티|미용|메이크업|네일|피부/.test(e)) return "K-뷰티 셀프케어";
  if (/회계|세무|법|financial|tax/.test(e)) return "이민자 생활 행정";
  if (/마케팅|콘텐츠|글|writing|블로그|sns/.test(e)) return "콘텐츠 / SNS";
  if (/it|개발|코딩|디지털|컴퓨터/.test(e)) return "디지털 활용";
  if (/한국어|언어|영어/.test(e)) return "한국어 / 영어";
  return "라이프 코칭";
}
