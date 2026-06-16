"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "ok" | "error";

export function ApplyForm({
  defaultName,
  defaultExperience,
}: {
  defaultName?: string;
  defaultExperience?: string;
} = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrMsg("");

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      kakao: String(fd.get("kakao") ?? "").trim(),
      city: String(fd.get("city") ?? "").trim(),
      experience: String(fd.get("experience") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `요청 실패 (${res.status})`);
      }
      setStatus("ok");
    } catch (err) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "알 수 없는 오류");
    }
  }

  const submitting = status === "submitting";
  const done = status === "ok";

  return (
    <form
      onSubmit={onSubmit}
      className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] p-5"
    >
      <Field
        id="name"
        label="이름 (한글)"
        required
        placeholder="예: 김민주"
        defaultValue={defaultName}
      />
      <Field
        id="email"
        type="email"
        label="이메일"
        required
        placeholder="you@example.com"
      />
      <Field
        id="kakao"
        label={
          <>
            카카오톡 ID{" "}
            <span className="text-[var(--color-fg-dim)] font-normal">(선택)</span>
          </>
        }
        placeholder="더 빠른 안내를 받고 싶다면"
      />
      <Field
        id="city"
        label="거주 지역"
        placeholder="예: Bellevue, WA / Los Angeles, CA"
      />
      <div className="flex flex-col gap-1.5 mb-3.5">
        <label
          htmlFor="experience"
          className="text-[13px] text-[var(--color-fg-mute)] font-semibold"
        >
          내가 가진 경험 / 관심사 한 줄
        </label>
        <textarea
          id="experience"
          name="experience"
          rows={3}
          defaultValue={defaultExperience}
          placeholder="예: 한국에서 교사였고, 미국에서 두 아이 키우는 중. 주변 엄마들 입시 상담을 자주 함."
          className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-xl text-[var(--color-fg)] px-3.5 py-3.5 text-[15px] outline-none focus:border-[var(--color-accent)] focus:bg-[#11111a] transition resize-y"
        />
        <span className="text-[12px] text-[var(--color-fg-dim)] mt-0.5">
          AI 진단의 입력값이 됩니다. 자세할수록 좋아요.
        </span>
      </div>

      <button
        type="submit"
        disabled={submitting || done}
        className="btn btn-primary w-full mt-1.5"
      >
        {done
          ? "접수 완료 — 24시간 안에 카톡 드릴게요 ✓"
          : submitting
            ? "보내는 중…"
            : "무료 진단 신청하기 →"}
      </button>

      {status === "error" && (
        <p className="text-[13px] text-[var(--color-accent)] text-center mt-3">
          제출 실패: {errMsg} — 다시 시도해 주세요.
        </p>
      )}

      <p className="text-[12px] text-[var(--color-fg-dim)] text-center mt-3">
        제출 = 정보 활용 동의 · 개인 정보는 진단 용도 외 사용하지 않습니다.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  required,
  defaultValue,
}: {
  id: string;
  label: React.ReactNode;
  type?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 mb-3.5">
      <label
        htmlFor={id}
        className="text-[13px] text-[var(--color-fg-mute)] font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-xl text-[var(--color-fg)] px-3.5 py-3.5 text-[15px] outline-none focus:border-[var(--color-accent)] focus:bg-[#11111a] transition"
      />
    </div>
  );
}
