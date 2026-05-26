"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";

const NO_NAV_ROUTES = ["/", "/onboarding"];

const onboardingListeners = new Set<() => void>();

function emitOnboardingChange() {
  onboardingListeners.forEach((l) => l());
}

// Patch localStorage.setItem to detect same-tab writes for onboarding key
if (typeof window !== "undefined") {
  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = (key: string, value: string) => {
    origSetItem(key, value);
    if (key === "hyperfokus_onboarding") emitOnboardingChange();
  };
}

function subscribeOnboarding(callback: () => void) {
  onboardingListeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    onboardingListeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getOnboardingSnapshot() {
  return localStorage.getItem("hyperfokus_onboarding");
}

function getOnboardingServerSnapshot() {
  return null;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const onboardingData = useSyncExternalStore(
    subscribeOnboarding,
    getOnboardingSnapshot,
    getOnboardingServerSnapshot
  );
  const onboarded = !!onboardingData;

  const showNav = onboarded && !NO_NAV_ROUTES.includes(pathname);

  return (
    <>
      <main className={`flex-1 ${showNav ? "pb-[72px]" : ""}`}>
        <div className="page-enter">{children}</div>
      </main>
      {showNav && <BottomNav />}
    </>
  );
}
