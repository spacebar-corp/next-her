"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getProfile,
  getRoutine,
  getJournal,
  todayKey,
  listJournalDates,
  type Profile,
} from "@/lib/storage";

export default function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [routineDone, setRoutineDone] = useState(0);
  const [hasJournalToday, setHasJournalToday] = useState(false);
  const [journalCount, setJournalCount] = useState(0);

  useEffect(() => {
    setProfile(getProfile());
    const r = getRoutine(todayKey());
    setRoutineDone(
      [r.step1, r.step2, r.step3, r.step4].filter(Boolean).length,
    );
    setHasJournalToday(getJournal(todayKey()) !== null);
    setJournalCount(listJournalDates().length);
  }, []);

  const name = profile?.name ?? "어머니";
  const today = new Date();
  const dateStr = today.toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  return (
    <div className="wrap pt-7 pb-4">
      <div className="text-[var(--color-fg-dim)] text-[13px] mb-1">
        {dateStr}
      </div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.02em] leading-[1.25] mb-2">
        오늘도 시작이에요, {name}님.
      </h1>
      <p className="text-[var(--color-fg-mute)] text-[15px] mb-6">
        매일 15분이면 충분해요. 작게, 멈추지 않게.
      </p>

      {/* Today's status card */}
      <div className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] p-5 mb-4">
        <div className="kicker">오늘의 상태</div>
        <div className="flex items-end gap-3 mt-1.5">
          <div className="text-[32px] font-extrabold tracking-[-0.02em] leading-none">
            {routineDone}
            <span className="text-[var(--color-fg-dim)] text-[18px] font-bold">
              /4
            </span>
          </div>
          <div className="text-[var(--color-fg-mute)] text-[13px] pb-1">
            루틴 완료
          </div>
        </div>
        <div className="mt-3 h-1.5 bg-[var(--color-bg-deep)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-all"
            style={{ width: `${(routineDone / 4) * 100}%` }}
          />
        </div>
        <Link
          href="/app/routine"
          className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-accent)]"
        >
          오늘의 15분 루틴 →
        </Link>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <QuickCard
          href="/app/coach"
          icon="💬"
          title="AI 코치"
          desc="첫 오퍼 진단"
          accent
        />
        <QuickCard
          href="/app/journal"
          icon="📝"
          title="오늘의 노트"
          desc={hasJournalToday ? "작성 완료 ✓" : "5줄만 쓰기"}
        />
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Stat n={journalCount.toString()} label="누적 노트" />
        <Stat n={profile ? "1" : "0"} label="목표" />
        <Stat n="6주" label="여정" />
      </div>

      {/* Next milestone */}
      <div className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-[18px] p-5">
        <div className="kicker">목표</div>
        <p className="text-[15px] leading-[1.55] mt-1.5">
          {profile?.goal || "6주 안에 첫 고객 후보에게 메시지 보내기"}
        </p>
        <Link
          href="/app/apply"
          className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-accent)]"
        >
          무료 진단 신청하기 →
        </Link>
      </div>
    </div>
  );
}

function QuickCard({
  href,
  icon,
  title,
  desc,
  accent,
}: {
  href: string;
  icon: string;
  title: string;
  desc: string;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className="rounded-[18px] p-4 border transition active:scale-[0.98]"
      style={
        accent
          ? {
              background:
                "linear-gradient(135deg, rgba(255,122,89,0.18), rgba(255,209,102,0.06))",
              borderColor: "rgba(255,122,89,0.35)",
            }
          : {
              background: "var(--color-bg-soft)",
              borderColor: "var(--color-border)",
            }
      }
    >
      <div className="text-[26px] leading-none mb-2">{icon}</div>
      <div className="font-bold text-[15px]">{title}</div>
      <div className="text-[12px] text-[var(--color-fg-mute)] mt-0.5">
        {desc}
      </div>
    </Link>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-xl p-3 text-center">
      <div className="text-[18px] font-extrabold tracking-[-0.02em]">{n}</div>
      <div className="text-[11px] text-[var(--color-fg-dim)] mt-0.5">
        {label}
      </div>
    </div>
  );
}
