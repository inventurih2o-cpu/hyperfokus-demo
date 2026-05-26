"use client";

import { useRouter } from "next/navigation";
import { Heart, MessageCircle, Shield, Check } from "lucide-react";
import { toast } from "sonner";
import { activatePremium } from "@/lib/premium";
import { Logo } from "@/components/Logo";

const FEATURES = [
  {
    icon: Heart,
    title: "Connection",
    desc: "Finde Menschen, die auf deiner Frequenz sind. Kein Wischen, kein Algorithmus. Echte Profile.",
  },
  {
    icon: MessageCircle,
    title: "Direkte Nachrichten",
    desc: "Schreib, wenn du bereit bist. Keine Zeitdrucks, keine gelesen-Haken.",
  },
  {
    icon: Shield,
    title: "Geschützter Raum",
    desc: "Werbefrei, spam-frei, urteilsfrei. Dein Raum, deine Geschwindigkeit.",
  },
];

export default function PlusPage() {
  const router = useRouter();

  function handleUpgrade() {
    activatePremium();
    toast("Plus ist an. Viel Spaß.");
    router.push("/connections");
  }

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      <div className="flex flex-col items-center text-center max-w-sm mx-auto">
        <Logo />

        <h1 className="mt-6 text-2xl font-bold">
          <span className="text-hf-primary">Hyperfokus</span>{" "}
          <span className="text-hf-accent">Plus</span>
        </h1>

        <p className="mt-3 text-base text-muted-foreground leading-relaxed">
          Tiefe Verbindungen brauchen Raum.
        </p>

        <div className="mt-8 w-full space-y-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex items-start gap-3 text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-hf-primary/10">
                  <Icon size={20} className="text-hf-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 w-full rounded-xl border border-border bg-muted/30 p-4">
          <p className="text-sm text-muted-foreground">
            14 Tage kostenlos testen.
          </p>
          <p className="mt-1 text-lg font-bold">
            14,99 €<span className="text-sm font-normal text-muted-foreground">/Monat</span>
          </p>
          <p className="text-xs text-muted-foreground">
            oder 119 €/Jahr (spart 2 Monate)
          </p>
        </div>

        <button
          onClick={handleUpgrade}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-hf-accent text-base font-semibold text-white transition-all duration-200 hover:bg-hf-accent/90 active:scale-[0.98]"
        >
          <Check size={18} />
          14 Tage testen
        </button>

        <p className="mt-3 text-xs text-muted-foreground">
          Jederzeit kündbar. Kein Kleingedrucktes.
        </p>
      </div>
    </div>
  );
}
