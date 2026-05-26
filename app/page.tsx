"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="flex flex-col items-center gap-6 max-w-sm">
        <Logo size="large" />

        <h1 className="text-2xl font-semibold text-foreground">
          Endlich verstanden.
        </h1>

        <p className="text-base text-muted-foreground leading-relaxed">
          Community, Events und Connection.
          <br />
          Für Köpfe, die anders ticken.
        </p>

        <Link
          href="/onboarding"
          className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-xl bg-hf-primary px-8 text-base font-semibold text-white transition-all duration-200 hover:bg-hf-primary/90 active:scale-[0.98]"
        >
          Loslegen
        </Link>

        <Link
          href="/feed"
          className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Schon dabei? Hier weiter.
        </Link>

        <p className="mt-8 text-xs text-muted-foreground/60">
          von Inventurio
        </p>
      </div>
    </div>
  );
}
