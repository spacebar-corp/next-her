"use client";

import { useEffect, useState } from "react";
import { getRoutine, setRoutine, todayKey, type RoutineState } from "@/lib/storage";

const steps = [
  {
    key: "step1" as const,
    time: "3분",
    color: "#ffd166",
    title: "오늘 상태 체크",
    desc: "지금 자신감 / 불안 / 막힘 — 한 줄로 적어보세요.",
    placeholder: "지금 상태…",
  },
  {
    key: "step2" as const,
    time: "5분",
    color: "#ff7a59",
    title: "오늘의 1개 액션 정하기",
    desc: "15분 안에 끝낼 수 있는, 진짜 작은 행동 1개.",
    placeholder: "예: 카톡 한 명에게 인사 메시지 보내기",
  },
  {
    key: "step3" as const,
    time: "5분",
    color: "#7be8a3",
    title: "실행",
    desc: "DM 하나, 콘텐츠 한 줄, 가격 한 번 테스트 — 실제로 보내세요.",
    placeholder: "방금 보낸 메시지나 한 행동…",
  },
  {
    key: "step4" as const,
    time: "2분",
    color: "#a78bfa",
    title: "노트 남기기",
    desc: "오늘 배운 점 + 내일 액션을 노트 탭에 짧게.",
    placeholder: "오늘의 한 줄 회고…",
  },
];

export default function RoutinePage() {
  const [state, setState] = useState<RoutineState>({
    step1: false,
    step2: false,
    step3: false,
    step4: false,
  });
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    setState(getRoutine(todayKey()));
  }, []);

  function toggle(key: keyof RoutineState) {
    const next = { ...state, [key]: !state[key] };
    setState(next);
    setRoutine(todayKey(), next);
  }

  const completed = Object.values(state).filter(Boolean).length;
  const allDone = completed === 4;

  return (
    <div className="wrap pt-7 pb-4">
      <div className="kicker">15분 데일리 루틴</div>
      <h1 className="text-[24px] font-extrabold tracking-[-0.02em] mb-2">
        오늘 15분, 작게 한 번.
      </h1>
      <p className="text-[var(--color-fg-mute)] text-[14px] mb-5">
        매일 멈추지 않는 게 첫 고객까지 가는 길이에요.
      </p>

      {/* progress */}
      <div className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] p-4 mb-5">
        <div className="flex items-baseline justify-between mb-2">
          <div className="text-[13px] text-[var(--color-fg-mute)] font-semibold">
            오늘 진행
          </div>
          <div className="text-[14px] font-bold">
            {completed}
            <span className="text-[var(--color-fg-dim)]">/4</span>
          </div>
        </div>
        <div className="flex h-2 rounded-full overflow-hidden bg-[var(--color-bg-deep)]">
          {steps.map((s) => (
            <div
              key={s.key}
              className="h-full transition-all"
              style={{
                background: state[s.key] ? s.color : "transparent",
                flex: 1,
              }}
            />
          ))}
        </div>
        {allDone && (
          <p className="text-[var(--color-ok)] text-[13px] font-semibold mt-3 text-center">
            🎉 오늘 루틴 완주! 잘하셨어요.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {steps.map((s) => {
          const on = state[s.key];
          return (
            <div
              key={s.key}
              className="bg-[var(--color-bg-soft)] border rounded-[16px] p-4 transition"
              style={{
                borderColor: on ? s.color : "var(--color-border)",
                opacity: on ? 0.7 : 1,
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="text-[11px] font-bold tracking-[0.04em] px-2 py-0.5 rounded-full"
                  style={{
                    background: `${s.color}22`,
                    color: s.color,
                    border: `1px solid ${s.color}55`,
                  }}
                >
                  {s.time}
                </span>
                <div className="font-bold text-[15px] flex-1">{s.title}</div>
                <button
                  onClick={() => toggle(s.key)}
                  aria-label={on ? "취소" : "완료"}
                  className="w-7 h-7 rounded-full grid place-items-center transition"
                  style={{
                    background: on ? s.color : "transparent",
                    border: `2px solid ${on ? s.color : "var(--color-border)"}`,
                    color: on ? "#0b0b0f" : "transparent",
                  }}
                >
                  ✓
                </button>
              </div>
              <p className="text-[13px] text-[var(--color-fg-mute)] leading-[1.5] mb-2">
                {s.desc}
              </p>
              <input
                value={notes[s.key] ?? ""}
                onChange={(e) => setNotes({ ...notes, [s.key]: e.target.value })}
                placeholder={s.placeholder}
                className="w-full bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-lg text-[var(--color-fg)] px-3 py-2 text-[13.5px] outline-none focus:border-[var(--color-accent)] transition"
              />
            </div>
          );
        })}
      </div>

      <p className="text-center text-[12px] text-[var(--color-fg-dim)] mt-6">
        2일 멈추면 휴먼 코치가 카톡으로 안부를 묻습니다.
      </p>
    </div>
  );
}
