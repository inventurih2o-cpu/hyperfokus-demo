"use client";

import { useSyncExternalStore } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Clock, MessageSquare, Search, Copy } from "lucide-react";
import { profiles } from "@/lib/demo-data";
import { Avatar } from "@/components/Avatar";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";

export default function ProfilPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // "me" = show onboarding data as own profile
  if (id === "me") {
    return <MeProfile />;
  }

  const profile = profiles.find((p) => p.id === id);

  if (!profile) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center p-4">
        <p className="text-muted-foreground">Profil nicht gefunden.</p>
      </div>
    );
  }

  function copyEisbrecher(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      toast("Kopiert! Füg ihn einfach in eine Nachricht ein.");
    });
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
        <button
          onClick={() => router.back()}
          className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <span className="font-semibold">Profil</span>
      </div>

      <div className="p-6 flex flex-col items-center text-center">
        <Avatar name={profile.name} color={profile.avatarColor} size="lg" />
        <h1 className="mt-3 text-xl font-bold">{profile.name}, {profile.age}</h1>
        <p className="text-sm text-muted-foreground">{profile.city}</p>

        {/* Hyperfokus */}
        <div className="mt-4 rounded-xl bg-hf-accent/10 px-5 py-3 w-full max-w-xs">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-hf-accent/70 mb-1">
            Aktueller Hyperfokus
          </p>
          <p className="text-base font-bold text-hf-accent">{profile.hyperfokus}</p>
        </div>
      </div>

      <div className="px-6 space-y-5">
        {/* Antwortzeit */}
        <div className="flex items-start gap-3">
          <Clock size={18} className="mt-0.5 text-hf-primary shrink-0" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Antwortzeit</p>
            <p className="text-sm">{profile.antwortzeit}</p>
          </div>
        </div>

        {/* Kommunikationsstil */}
        <div className="flex items-start gap-3">
          <MessageSquare size={18} className="mt-0.5 text-hf-primary shrink-0" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Wie ich kommuniziere</p>
            <p className="text-sm">{profile.kommunikationsstil}</p>
          </div>
        </div>

        {/* Was ich suche */}
        <div className="flex items-start gap-3">
          <Search size={18} className="mt-0.5 text-hf-primary shrink-0" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Was ich suche</p>
            <p className="text-sm">{profile.wasSuche}</p>
          </div>
        </div>

        {/* Eisbrecher */}
        <div className="pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Gesprächsstarter</p>
          <div className="space-y-2">
            {profile.eisbrecher.map((text, i) => (
              <button
                key={i}
                onClick={() => copyEisbrecher(text)}
                className="flex w-full items-center gap-3 rounded-xl border border-border bg-white p-3 text-left text-sm transition-all duration-200 hover:border-hf-primary/30 hover:bg-hf-primary/5 active:scale-[0.99]"
              >
                <span className="flex-1">{text}</span>
                <Copy size={14} className="shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-8" />
    </div>
  );
}

function subscribeNoop() {
  return () => {};
}

function getOnboardingSnapshot() {
  try {
    return localStorage.getItem("hyperfokus_onboarding") || "{}";
  } catch {
    return "{}";
  }
}

function getOnboardingServerSnapshot() {
  return "{}";
}

function MeProfile() {
  const raw = useSyncExternalStore(subscribeNoop, getOnboardingSnapshot, getOnboardingServerSnapshot);
  const stored = JSON.parse(raw);
  const name = stored.name || "Du";
  const city = stored.city || "";
  const hyperfokus = stored.hyperfokus || "";
  const mood = stored.mood || "";

  return (
    <div className="flex flex-col">
      <header className="border-b border-border px-4 py-4">
        <Logo />
        <h2 className="mt-2 text-lg font-semibold">Dein Profil</h2>
      </header>

      <div className="p-6 flex flex-col items-center text-center">
        <Avatar name={name} size="lg" />
        <h1 className="mt-3 text-xl font-bold">{name}</h1>
        {city && <p className="text-sm text-muted-foreground">{city}</p>}

        {hyperfokus && (
          <div className="mt-4 rounded-xl bg-hf-accent/10 px-5 py-3 w-full max-w-xs">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-hf-accent/70 mb-1">
              Aktueller Hyperfokus
            </p>
            <p className="text-base font-bold text-hf-accent">{hyperfokus}</p>
          </div>
        )}

        {mood && (
          <div className="mt-3 rounded-lg bg-muted px-4 py-2 text-sm">
            Stimmung: {mood}
          </div>
        )}
      </div>

      <div className="px-6">
        <p className="text-center text-sm text-muted-foreground">
          Das ist eine Demo. In der echten App kannst du hier dein Profil bearbeiten.
        </p>
      </div>
    </div>
  );
}
