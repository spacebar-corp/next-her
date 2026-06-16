"use client";

import { useEffect, useState } from "react";
import { ApplyForm } from "@/components/ApplyForm";
import { getProfile, type Profile } from "@/lib/storage";

export default function ApplyAppPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => setProfile(getProfile()), []);

  return (
    <div className="wrap pt-7 pb-4">
      <div className="kicker">신청</div>
      <h1 className="text-[24px] font-extrabold tracking-[-0.02em] mb-2">
        무료 AI 창업 진단부터.
      </h1>
      <p className="text-[var(--color-fg-mute)] text-[14px] mb-5">
        3분 안에 끝나는 짧은 진단 후, 카톡으로 첫 오퍼 후보 리포트를
        보내드립니다. {profile && <>안녕하세요 {profile.name}님 — 미리 알려주신 정보는 자동으로 채워뒀어요.</>}
      </p>
      <ApplyForm
        defaultName={profile?.name}
        defaultExperience={profile?.experience}
      />
    </div>
  );
}
