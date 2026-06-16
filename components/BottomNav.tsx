"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = {
  href: string;
  label: string;
  icon: string;
};

const tabs: Tab[] = [
  { href: "/app", label: "홈", icon: "🏠" },
  { href: "/app/coach", label: "코치", icon: "💬" },
  { href: "/app/journal", label: "노트", icon: "📝" },
  { href: "/app/routine", label: "루틴", icon: "⏱" },
  { href: "/app/apply", label: "신청", icon: "✨" },
];

export function BottomNav() {
  const path = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-border)]"
      style={{
        background: "rgba(11,11,15,0.92)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <ul className="grid grid-cols-5">
        {tabs.map((t) => {
          const active = path === t.href;
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                className="flex flex-col items-center justify-center gap-0.5 py-2.5"
                style={{
                  color: active
                    ? "var(--color-accent)"
                    : "var(--color-fg-dim)",
                }}
              >
                <span className="text-[18px] leading-none">{t.icon}</span>
                <span className="text-[10px] font-semibold">{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
