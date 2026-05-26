"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { usePremium } from "@/lib/premium";

interface PremiumLockProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function PremiumLock({
  title = "Das hier braucht Plus.",
  description = "Tiefe Verbindungen brauchen Raum. Werbefrei und geschützt.",
  children,
}: PremiumLockProps) {
  const { premium } = usePremium();

  if (premium) {
    return <div className="premium-unlock">{children}</div>;
  }

  return (
    <div className="relative">
      <div className="pointer-events-none select-none" style={{ filter: "blur(8px)" }}>
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm px-6">
        <div className="flex flex-col items-center gap-4 max-w-xs text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-hf-primary/10">
            <Lock className="h-6 w-6 text-hf-primary" />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          <Link
            href="/plus"
            className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-hf-accent px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-hf-accent/90 active:scale-[0.98]"
          >
            Plus entdecken
          </Link>
        </div>
      </div>
    </div>
  );
}
