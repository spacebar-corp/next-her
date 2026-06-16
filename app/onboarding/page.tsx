"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setProfile } from "@/lib/storage";

const steps = [
  {
    kicker: "Step 1 / 3",
    title: "어떻게 불러드릴까요?",
    sub: "AI 코치가 부를 이름이에요.",
    field: "name",
    placeholder: "예: 민주",
    type: "text",
  },
  {
    kicker: "Step 2 / 3",
    title: "지금 가장 자신 있는 게 뭐예요?",
    sub: "한국에서 한 일, 잘하는 것, 좋아하는 분야 — 한 줄로요.",
    field: "experience",
    placeholder: "예: 한국에서 교사였고, 아이 둘 키우는 중",
    type: "textarea",
  },
  {
    kicker: "Step 3 / 3",
    title: "6주 뒤, 무엇을 이루고 싶어요?",
    sub: "거창하지 않아도 돼요. 작아도 좋아요.",
    field: "goal",
    placeholder: "예: 작은 컨설팅 1건이라도 받아보기",
    type: "textarea",
  },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [goal, setGoal] = useState("");

  const current = steps[step];
  const values = { name, experience, goal };
  const currentValue = values[current.field as keyof typeof values];
  const canNext = currentValue.trim().length > 0;

  function onNext() {
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    setProfile({
      name: name.trim(),
      experience: experience.trim(),
      goal: goal.trim(),
      onboardedAt: new Date().toISOString(),
    });
    router.replace("/app");
  }

  function onBack() {
    if (step > 0) setStep(step - 1);
    else router.back();
  }

  function onChange(v: string) {
    if (current.field === "name") setName(v);
    if (current.field === "experience") setExperience(v);
    if (current.field === "goal") setGoal(v);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="pt-5 px-5">
        <button
          onClick={onBack}
          className="text-[var(--color-fg-dim)] text-[14px]"
          aria-label="뒤로"
        >
          ← 뒤로
        </button>
        <div className="mt-4 h-1 bg-[var(--color-bg-soft)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-all"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1 wrap pt-10 pb-8">
        <div className="kicker">{current.kicker}</div>
        <h1 className="text-[26px] leading-[1.25] tracking-[-0.02em] font-extrabold mb-2.5">
          {current.title}
        </h1>
        <p className="text-[var(--color-fg-mute)] text-[15px] mb-7">
          {current.sub}
        </p>

        {current.type === "text" ? (
          <input
            autoFocus
            value={currentValue}
            onChange={(e) => onChange(e.target.value)}
            placeholder={current.placeholder}
            className="w-full bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-xl text-[var(--color-fg)] px-4 py-4 text-[17px] outline-none focus:border-[var(--color-accent)] transition"
            onKeyDown={(e) => {
              if (e.key === "Enter" && canNext) onNext();
            }}
          />
        ) : (
          <textarea
            autoFocus
            value={currentValue}
            onChange={(e) => onChange(e.target.value)}
            placeholder={current.placeholder}
            rows={4}
            className="w-full bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-xl text-[var(--color-fg)] px-4 py-4 text-[16px] outline-none focus:border-[var(--color-accent)] transition resize-none"
          />
        )}
      </main>

      <footer
        className="px-5 pt-3 pb-5"
        style={{ paddingBottom: "calc(20px + env(safe-area-inset-bottom))" }}
      >
        <button
          disabled={!canNext}
          onClick={onNext}
          className="btn btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {step < steps.length - 1 ? "다음 →" : "시작하기 →"}
        </button>
      </footer>
    </div>
  );
}
