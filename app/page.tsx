import { ApplyForm } from "@/components/ApplyForm";

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-[14px] backdrop-saturate-[140%] bg-[rgba(11,11,15,0.72)] border-b border-white/[0.06]">
        <div className="wrap flex items-center justify-between h-[54px]">
          <div className="flex items-center gap-2 font-bold tracking-[-0.01em]">
            <span className="w-[18px] h-[18px] rounded-md bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)]" />
            My Next Chapter
          </div>
          <a
            href="/app"
            className="text-[13px] font-semibold bg-[var(--color-fg)] text-black px-3.5 py-2 rounded-full"
          >
            앱 체험
          </a>
        </div>
      </header>

      <main>
        <Hero />
        <Problem />
        <Features />
        <Weeks />
        <Trust />
        <Circle />
        <Pricing />
        <Apply />
        <Faq />
      </main>

      <footer className="border-t border-[var(--color-border)] pt-8 pb-11 text-[var(--color-fg-dim)] text-[13px] text-center">
        <div className="wrap">
          <div className="flex justify-center gap-[18px] mb-3.5">
            <a href="/app">앱 체험</a>
            <a href="#apply">신청</a>
            <a href="#how">기능</a>
            <a href="mailto:hello@mynextchapter.ai">문의</a>
          </div>
          <div>© 2026 My Next Chapter AI · 서울 / 시애틀</div>
        </div>
      </footer>

      {/* sticky mobile cta */}
      <div className="fixed inset-x-0 bottom-0 z-[60] px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-[12px] bg-gradient-to-t from-[rgba(11,11,15,0.92)] via-[rgba(11,11,15,0.92)] to-transparent hidden max-[560px]:block">
        <div className="wrap">
          <a href="/app" className="btn btn-primary w-full">
            AI 코치 무료 체험 →
          </a>
        </div>
      </div>
      <div className="hidden max-[560px]:block h-[90px]" aria-hidden />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-9 pb-7 relative">
      <div className="wrap">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.02em] text-[var(--color-accent-soft)] bg-[rgba(255,122,89,0.12)] px-3 py-1.5 rounded-full border border-[rgba(255,122,89,0.25)]">
          ● 6주 코호트 · 정원 8명
        </span>
        <h1 className="text-[32px] leading-[1.18] tracking-[-0.02em] mt-[18px] mb-3.5 font-extrabold">
          AI와 함께
          <br />
          <span className="bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] bg-clip-text text-transparent">
            나의 다음 일
          </span>
          을<br />
          시작합니다.
        </h1>
        <p className="text-[16px] text-[var(--color-fg-mute)] mb-[22px]">
          미국에 사는 한인 엄마를 위한
          <br />
          6주 AI 창업 실행 프로그램. 하루 15분, 내 경험을 첫 오퍼로 바꿉니다.
        </p>

        <div className="flex flex-col gap-2.5 mb-[22px]">
          <a href="/app" className="btn btn-primary">
            AI 코치 무료 체험 →
          </a>
          <a href="#how" className="btn btn-ghost">
            어떻게 진행되나요?
          </a>
        </div>

        <div className="flex gap-3.5 text-[var(--color-fg-dim)] text-[13px] border-t border-[var(--color-border)] pt-[18px]">
          <div>
            <b className="text-[var(--color-fg)] font-bold">6주</b> · 매일 15분
          </div>
          <div>
            <b className="text-[var(--color-fg)] font-bold">8명</b> · 한국어 진행
          </div>
          <div>
            <b className="text-[var(--color-fg)] font-bold">$0</b> · 첫 진단 무료
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const qs = [
    '"내가 다시 돈을 벌 수 있을까?"',
    '"내 경험이 정말 가치가 있을까?"',
    '"AI를 배웠는데… 어디에 써야 할지 모르겠다."',
  ];
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="kicker">왜 지금</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          다시 시작하고 싶은데,
          <br />
          혼자서는 어디부터?
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          아이를 키우며 멈춰 있던 커리어. AI를 배웠지만 내 일로 연결되지 않는
          답답함.
        </p>
        <div className="flex flex-col gap-2.5">
          {qs.map((q, i) => (
            <div
              key={i}
              className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] py-[18px] px-[18px] flex gap-3.5 items-start"
            >
              <div className="flex-none w-7 h-7 rounded-lg grid place-items-center text-[12px] font-extrabold text-[var(--color-accent)] bg-[rgba(255,122,89,0.12)] border border-[rgba(255,122,89,0.25)]">
                Q{i + 1}
              </div>
              <p className="m-0 text-[15.5px] leading-[1.5]">{q}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="how" className="py-12">
      <div className="wrap">
        <div className="kicker">3가지 핵심 기능</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          혼자가 아니게,
          <br />
          멈추지 않게.
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          매일 짧게, 6주 동안 — AI 코치가 당신의 경험을 첫 오퍼로 바꿉니다.
        </p>

        <div className="flex flex-col gap-4 mt-2">
          <FeatureCard num="01" title="AI Life-to-Business Coach" tagline='"내 인생을 사업으로 번역해주는 AI"'>
            <div className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-2xl p-3.5 flex flex-col gap-2.5">
              <div className="self-end max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-br text-[14px] leading-[1.5] bg-[var(--color-accent)] text-[#1a0a04] font-medium">
                저는 미국에서 아이 둘 키웠고, 한국에서 교사였어요. 주변 엄마들
                입시 상담을 자주 해줘요.
              </div>
              <div className="self-start flex gap-1 items-center px-3 py-2 bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-2xl rounded-bl">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
              <div className="self-start max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-bl text-[14px] leading-[1.5] bg-[var(--color-bg-soft)] text-[var(--color-fg)] border border-[var(--color-border)]">
                당신의 첫 오퍼는
                <br />
                <b className="text-[var(--color-accent-2)]">
                  "미국 중학교 입학을 앞둔 한인 부모를 위한 1:1 학교 적응 컨설팅"
                </b>
                이 될 수 있어요.
                <br />
                <br />
                · 첫 테스트 가격:{" "}
                <b className="text-[var(--color-accent-2)]">$49–$99</b>
                <br />· 첫 고객 후보: 한국학교, 카카오톡 학부모 그룹, 지역 교회
                엄마 모임
                <br />· 다음 액션: 15분 안에 카톡 한 명에게 메시지 보내기
              </div>
            </div>
          </FeatureCard>

          <FeatureCard num="02" title="Mom Founder Journal" tagline='"하루 5줄, 내 창업의 척추가 되는 노트"'>
            <div className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-2xl p-1.5">
              <JournalRow label="오늘 한 일" value="학부모 단톡방에 컨설팅 소개 글 올림" />
              <JournalRow label="오늘 배운 것" value={'"입학 한 달 전이 골든타임"이라는 피드백'} />
              <JournalRow label="고객의 말" value={'"우리 애 영어가 부족해서 너무 걱정돼요"'} />
              <JournalRow label="감정">
                <Tag>설렘</Tag>
                <Tag>약간 불안</Tag>
              </JournalRow>
              <JournalRow label="내일 15분" value="관심 보인 분께 1:1 무료 상담 제안 DM" last />
            </div>
            <p className="text-[14px] text-[var(--color-fg-mute)] mt-3.5">
              노트가 쌓일수록 AI 코치가 더 정확하게 나를 압니다.{" "}
              <b className="text-[var(--color-accent-2)]">갈아탈 수 없는 이유</b>가
              됩니다.
            </p>
          </FeatureCard>

          <FeatureCard num="03" title="15-Minute Daily Routine" tagline='"하루 15분이면, 6주 뒤엔 첫 고객"'>
            <div className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-2xl p-[18px]">
              <div className="flex rounded-[10px] overflow-hidden h-3.5 bg-[var(--color-bg-soft)] mb-3.5">
                <div className="flex-[3] bg-[#ffd166]" />
                <div className="flex-[5] bg-[#ff7a59]" />
                <div className="flex-[5] bg-[#7be8a3]" />
                <div className="flex-[2] bg-[#a78bfa]" />
              </div>
              <div className="flex flex-col gap-2.5">
                <RoutineItem time="3분" color="#ffd166" label="오늘 상태 체크" desc="AI가 먼저 묻습니다 — 자신감/불안/막힘" />
                <RoutineItem time="5분" color="#ff7a59" label="오늘의 1개 액션 정하기" desc="15분 안에 끝낼 수 있는 작은 행동" />
                <RoutineItem time="5분" color="#7be8a3" label="실행" desc="고객 한 명에게 DM, 콘텐츠 한 줄, 가격 한 번 테스트" />
                <RoutineItem time="2분" color="#a78bfa" label="노트 남기기" desc="한 일·배운 것·내일 액션" />
              </div>
            </div>
            <p className="text-[14px] text-[var(--color-fg-mute)] mt-3.5">
              2일 멈추면? 휴먼 코치가 먼저 카톡으로 안부를 묻습니다.
            </p>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  num,
  title,
  tagline,
  children,
}: {
  num: string;
  title: string;
  tagline: string;
  children: React.ReactNode;
}) {
  return (
    <article className="feat-grad bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[22px] p-[22px] relative overflow-hidden">
      <div className="flex items-center gap-3 mb-3.5">
        <span className="text-[12px] font-extrabold text-[var(--color-accent)] px-2.5 py-1 rounded-full bg-[rgba(255,122,89,0.12)] border border-[rgba(255,122,89,0.3)] tracking-[0.04em]">
          FEATURE {num}
        </span>
      </div>
      <h3 className="m-0 text-[20px] tracking-[-0.01em] font-extrabold">{title}</h3>
      <p className="text-[var(--color-fg-mute)] text-[14px] mt-1.5 mb-4">{tagline}</p>
      {children}
    </article>
  );
}

function JournalRow({
  label,
  value,
  children,
  last,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={`flex gap-3 px-3 py-3 ${last ? "" : "border-b border-[var(--color-border)]"}`}
    >
      <div className="flex-none w-[92px] text-[12px] text-[var(--color-fg-dim)] font-semibold">
        {label}
      </div>
      <div className="flex-1 text-[14px] text-[var(--color-fg)] leading-[1.5]">
        {children ?? value}
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[11px] font-semibold px-1.5 py-0.5 rounded-md mr-1 bg-[rgba(123,232,163,0.1)] text-[var(--color-ok)] border border-[rgba(123,232,163,0.2)]">
      {children}
    </span>
  );
}

function RoutineItem({
  time,
  color,
  label,
  desc,
}: {
  time: string;
  color: string;
  label: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3 items-center text-[14px]">
      <div className="w-[42px] flex-shrink-0 text-[12px] font-bold tracking-[0.02em] text-[var(--color-fg-dim)] text-right">
        {time}
      </div>
      <span
        className="w-2.5 h-2.5 rounded-full"
        style={{ background: color }}
      />
      <div className="flex flex-col">
        <span className="text-[var(--color-fg)]">{label}</span>
        <span className="text-[var(--color-fg-dim)] text-[12.5px] mt-0.5">
          {desc}
        </span>
      </div>
    </div>
  );
}

function Weeks() {
  const items = [
    ["W1", "Self Discovery", "내 경험·역량·관심사를 AI로 분석. 첫 오퍼 후보 3개 도출."],
    ["W2", "Offer Design", "오퍼 1개 픽 → 가격·약속·대상 정의. 한 줄 소개문 완성."],
    ["W3", "First 5 Customers", "고객 후보 5명 리스트업 + 첫 DM/카톡 메시지 발송."],
    ["W4", "Voice of Customer", "1:1 무료 상담 2건 → 진짜 문제·언어 캡처."],
    ["W5", "First Paid Offer", "유료 오퍼 런칭 — 첫 결제 시도."],
    ["W6", "Story → Asset", "6주 노트를 블로그·뉴스레터·온라인 클래스 초안으로 변환."],
  ] as const;
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="kicker">6주 여정</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          6주 뒤,
          <br />
          당신은 첫 고객 후보에게
          <br />
          제안을 보냈습니다.
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          크게 시작하지 않아도 됩니다. 매일 15분, 작게.
        </p>

        <div className="flex flex-col gap-2.5">
          {items.map(([wk, title, desc]) => (
            <div
              key={wk}
              className="flex gap-3.5 items-start py-4 px-[18px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[14px]"
            >
              <div className="flex-none w-10 h-10 rounded-xl grid place-items-center font-extrabold bg-[var(--color-bg-card)] text-[var(--color-accent)] border border-[var(--color-border)] text-[14px]">
                {wk}
              </div>
              <div>
                <h4 className="m-0 mb-1 text-[15px] font-bold">{title}</h4>
                <p className="m-0 text-[var(--color-fg-mute)] text-[13.5px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const stats = [
    ["92", "/1,000", "한인 미국인 사업 소유율 (전체 이민자 평균 대비 매우 높음)"],
    ["85", "%", "한인 미국인이 매일 KakaoTalk 사용 — 신뢰 기반 확산 채널"],
    ["60", "%", "한국계 25세 이상 학사 이상 학위 보유 — 전문성 자산"],
    ["82", "%", "한인 이민자 미국 거주 10년+ — 안정된 생활 기반"],
  ] as const;
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="kicker">왜 한인 엄마인가</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          이미 준비된 시장.
          <br />
          비어 있는 인프라.
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          한인 이민자 커뮤니티는 사업 성향과 신뢰 네트워크가 강합니다. 단지 시작
          도구가 없을 뿐.
        </p>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {stats.map(([n, suffix, label]) => (
            <div
              key={label}
              className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[14px] p-4"
            >
              <div className="text-[24px] font-extrabold tracking-[-0.02em]">
                <span className="text-[var(--color-accent)]">{n}</span>
                {suffix}
              </div>
              <div className="text-[12px] text-[var(--color-fg-dim)] mt-1">{label}</div>
            </div>
          ))}
        </div>
        <p className="text-[var(--color-fg-mute)] text-[12.5px] mt-[18px]">
          출처: Pew Research Center, Immigration Research Initiative, Kakao Corp
          (2024–2026).
        </p>
      </div>
    </section>
  );
}

function Circle() {
  const initials = ["민", "수", "지", "은", "현"];
  const gradients = [
    "linear-gradient(135deg,#ff7a59,#ffd166)",
    "linear-gradient(135deg,#7be8a3,#3ec479)",
    "linear-gradient(135deg,#a78bfa,#7b5cf6)",
    "linear-gradient(135deg,#ffd166,#ff7a59)",
    "linear-gradient(135deg,#60a5fa,#a78bfa)",
  ];
  return (
    <section className="py-12">
      <div className="wrap">
        <div
          className="border border-[var(--color-border)] rounded-[22px] p-6 text-center"
          style={{
            background:
              "radial-gradient(120% 70% at 50% 0%, rgba(255,122,89,.12), transparent 60%), var(--color-bg-soft)",
          }}
        >
          <div className="kicker">Founder Circle</div>
          <h2 className="text-[22px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
            혼자가 아닙니다.
            <br />
            5–8명의 비슷한 엄마와 함께.
          </h2>
          <div className="flex justify-center my-3.5">
            {initials.map((c, i) => (
              <div
                key={i}
                className="w-[42px] h-[42px] rounded-full border-[3px] border-[var(--color-bg-soft)] grid place-items-center text-[#1a0a04] font-extrabold text-[14px]"
                style={{
                  background: gradients[i],
                  marginLeft: i === 0 ? 0 : -10,
                }}
              >
                {c}
              </div>
            ))}
          </div>
          <p className="text-[var(--color-fg-mute)] text-[15px]">
            주 1회 그룹 체크인 + 휴먼 코치 + AI 코치.
            <br />
            막히면 사람이 함께 풉니다.
          </p>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="kicker">가격</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          첫 코호트
          <br />
          얼리버드 가격
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          정원 8명. 마감 시 다음 코호트는 2026년 9월에 시작합니다.
        </p>

        <div
          className="border border-[var(--color-border)] rounded-[22px] p-6"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,122,89,.08), transparent 50%)",
          }}
        >
          <span className="inline-block text-[12px] font-bold text-[var(--color-accent)] bg-[rgba(255,122,89,0.1)] px-2.5 py-1 rounded-full mb-2.5 tracking-[0.04em]">
            ★ EARLY BIRD · 6/30까지
          </span>
          <div className="text-[38px] font-extrabold tracking-[-0.02em] leading-none my-2">
            <span className="line-through text-[var(--color-fg-dim)] text-[20px] font-semibold mr-2">
              $499
            </span>
            $299
            <span className="text-[14px] text-[var(--color-fg-mute)] font-medium ml-1">
              {" "}
              / 6주
            </span>
          </div>
          <ul className="check-list m-0 mb-[22px] mt-[18px] p-0 list-none flex flex-col gap-2.5">
            <li>매일 AI 창업 코치 (한국어)</li>
            <li>파운더 노트 + 주간 AI 리포트</li>
            <li>오퍼 빌더 + 첫 고객 메시지 템플릿</li>
            <li>5–8명 Founder Circle (주 1회)</li>
            <li>휴먼 코치 1:1 30분 세션 × 2회</li>
            <li>6주 완주 시 다음 코호트 50% 할인</li>
          </ul>
          <a href="/app" className="btn btn-primary w-full">
            AI 코치 체험부터 시작하기 →
          </a>
        </div>
      </div>
    </section>
  );
}

function Apply() {
  return (
    <section id="apply" className="py-12">
      <div className="wrap">
        <div className="kicker">신청</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          먼저, 무료 AI 창업 진단부터.
        </h2>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          3분 안에 끝나는 짧은 진단 후, 카톡으로 첫 오퍼 후보 리포트를
          보내드립니다.
        </p>
        <ApplyForm />
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    [
      "창업이 너무 거창하게 느껴져요.",
      '"창업"이라는 단어 대신 "작은 비즈니스", "나의 일 만들기"로 시작합니다. 6주 목표는 거대한 사업이 아니라 첫 1명의 고객입니다.',
    ],
    [
      "AI를 잘 못 다뤄도 괜찮나요?",
      "괜찮습니다. AI 코치가 한국어로 먼저 묻고, 답만 하시면 됩니다. 별도의 프롬프트 학습이 필요 없습니다.",
    ],
    [
      "아이 돌보느라 시간이 정말 없어요.",
      "매일 15분이면 됩니다. 못 한 날엔 휴먼 코치가 카톡으로 짧게 챙겨드립니다. 멈춰도 다시 시작할 수 있게 설계되었습니다.",
    ],
    [
      "이미 작은 비즈니스를 하고 있는데도 도움이 될까요?",
      "네. Expert Mom / Small Business Mom 그룹이 별도로 운영됩니다. AI로 마케팅·콘텐츠·가격을 다시 설계합니다.",
    ],
    [
      "환불 정책은요?",
      "1주차 종료 시점까지 100% 환불 가능합니다. 맞지 않으면 부담 없이 그만두실 수 있습니다.",
    ],
  ] as const;
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="kicker">자주 묻는 질문</div>
        <h2 className="text-[26px] leading-[1.25] tracking-[-0.02em] mb-3 font-extrabold">
          궁금한 점
        </h2>
        <div className="flex flex-col gap-2.5">
          {items.map(([q, a]) => (
            <details
              key={q}
              className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[14px] py-4 px-[18px]"
            >
              <summary className="cursor-pointer flex justify-between items-center gap-2.5 text-[15px] font-semibold">
                {q}
              </summary>
              <p className="mt-3 text-[var(--color-fg-mute)] text-[14px] leading-[1.6]">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
