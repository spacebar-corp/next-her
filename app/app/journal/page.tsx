"use client";

import { useEffect, useState } from "react";
import {
  getJournal,
  setJournal,
  todayKey,
  listJournalDates,
  type JournalEntry,
} from "@/lib/storage";

const EMOTIONS = ["설렘", "약간 불안", "막힘", "자신감", "지침", "호기심"];

const empty: JournalEntry = {
  done: "",
  learned: "",
  customer: "",
  emotions: [],
  tomorrow: "",
};

export default function JournalPage() {
  const [date, setDate] = useState(todayKey());
  const [entry, setEntry] = useState<JournalEntry>(empty);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    setHistory(listJournalDates());
    const e = getJournal(date);
    setEntry(e ?? empty);
  }, [date]);

  function update<K extends keyof JournalEntry>(k: K, v: JournalEntry[K]) {
    setEntry({ ...entry, [k]: v });
  }

  function toggleEmotion(em: string) {
    const has = entry.emotions.includes(em);
    update(
      "emotions",
      has ? entry.emotions.filter((e) => e !== em) : [...entry.emotions, em],
    );
  }

  function save() {
    setJournal(date, entry);
    setSavedAt(new Date().toLocaleTimeString("ko-KR"));
    setHistory(listJournalDates());
  }

  const filled =
    !!entry.done.trim() ||
    !!entry.learned.trim() ||
    !!entry.customer.trim() ||
    entry.emotions.length > 0 ||
    !!entry.tomorrow.trim();

  return (
    <div className="wrap pt-7 pb-4">
      <div className="kicker">파운더 노트</div>
      <h1 className="text-[24px] font-extrabold tracking-[-0.02em] mb-2">
        하루 5줄, 내 창업의 척추.
      </h1>
      <p className="text-[var(--color-fg-mute)] text-[14px] mb-5">
        쌓일수록 AI 코치가 더 정확히 나를 압니다.
      </p>

      {/* Date selector */}
      <div className="flex gap-2 mb-5 overflow-x-auto -mx-5 px-5 py-1">
        {[todayKey(), ...history.filter((d) => d !== todayKey())]
          .slice(0, 7)
          .map((d) => (
            <button
              key={d}
              onClick={() => setDate(d)}
              className="flex-none px-3 py-2 rounded-full text-[12px] font-semibold border transition"
              style={{
                background:
                  d === date ? "var(--color-accent)" : "var(--color-bg-soft)",
                color: d === date ? "#1a0a04" : "var(--color-fg-mute)",
                borderColor:
                  d === date ? "var(--color-accent)" : "var(--color-border)",
              }}
            >
              {d === todayKey() ? "오늘" : d.slice(5)}
            </button>
          ))}
      </div>

      <div className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] p-4 flex flex-col gap-4">
        <JField
          label="오늘 한 일"
          value={entry.done}
          onChange={(v) => update("done", v)}
          placeholder="예: 학부모 단톡방에 컨설팅 소개 글 올림"
        />
        <JField
          label="오늘 배운 것"
          value={entry.learned}
          onChange={(v) => update("learned", v)}
          placeholder='예: "입학 한 달 전이 골든타임"이라는 피드백'
        />
        <JField
          label="고객의 말"
          value={entry.customer}
          onChange={(v) => update("customer", v)}
          placeholder='예: "우리 애 영어가 부족해서 너무 걱정돼요"'
        />
        <div className="flex flex-col gap-2">
          <label className="text-[12px] text-[var(--color-fg-dim)] font-semibold">
            오늘의 감정
          </label>
          <div className="flex flex-wrap gap-1.5">
            {EMOTIONS.map((em) => {
              const on = entry.emotions.includes(em);
              return (
                <button
                  key={em}
                  onClick={() => toggleEmotion(em)}
                  className="text-[12px] font-semibold px-2.5 py-1 rounded-full border transition"
                  style={{
                    background: on
                      ? "rgba(123,232,163,0.18)"
                      : "transparent",
                    color: on ? "var(--color-ok)" : "var(--color-fg-mute)",
                    borderColor: on
                      ? "rgba(123,232,163,0.45)"
                      : "var(--color-border)",
                  }}
                >
                  {em}
                </button>
              );
            })}
          </div>
        </div>
        <JField
          label="내일 15분"
          value={entry.tomorrow}
          onChange={(v) => update("tomorrow", v)}
          placeholder="예: 관심 보인 분께 1:1 무료 상담 제안 DM"
        />
      </div>

      <button
        onClick={save}
        disabled={!filled}
        className="btn btn-primary w-full mt-5 disabled:opacity-40"
      >
        저장하기 ✓
      </button>
      {savedAt && (
        <p className="text-center text-[12px] text-[var(--color-ok)] mt-3">
          저장됨 · {savedAt}
        </p>
      )}
    </div>
  );
}

function JField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-[var(--color-fg-dim)] font-semibold">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder={placeholder}
        className="bg-[var(--color-bg-deep)] border border-[var(--color-border)] rounded-xl text-[var(--color-fg)] px-3 py-2.5 text-[14.5px] outline-none focus:border-[var(--color-accent)] transition resize-none"
      />
    </div>
  );
}
