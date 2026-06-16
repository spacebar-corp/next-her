import { BottomNav } from "@/components/BottomNav";
import { OnboardingGate } from "@/components/OnboardingGate";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingGate>
      <div className="min-h-screen pb-[88px]">{children}</div>
      <BottomNav />
    </OnboardingGate>
  );
}
