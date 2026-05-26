"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";

const CITIES = [
  "Berlin", "Hamburg", "München", "Köln", "Frankfurt",
  "Stuttgart", "Düsseldorf", "Leipzig", "Mannheim", "Nürnberg",
  "Heidelberg", "Freiburg", "Wien", "Zürich", "Andere",
];

const PLACEHOLDER_ROTATIONS = [
  "Schlagzeug spielen bis 3 Uhr morgens",
  "Alles über Pilze lernen",
  "Neue Sprache in einer Woche",
  "Jede Folge eines Podcasts durchhören",
  "Häkeln. Einfach Häkeln.",
  "Origami-Kraniche falten",
  "Sourdough-Brot perfektionieren",
];

const MOODS = [
  { label: "Hyperfokus-Modus" },
  { label: "Entspannt" },
  { label: "Gedankenkarussell" },
  { label: "Energie leer" },
  { label: "Sozial aufgeladen" },
];

const GOALS = [
  { id: "community", label: "Community finden", desc: "Menschen, die mich verstehen" },
  { id: "events", label: "Events entdecken", desc: "Treffen, Workshops, Stammtische" },
  { id: "connection", label: "Connection aufbauen", desc: "Tiefere Verbindungen knüpfen" },
  { id: "austausch", label: "Austausch", desc: "Tipps, Erfahrungen, Alltag" },
  { id: "dating", label: "Dating", desc: "Jemanden finden, der es checkt" },
  { id: "freundschaft", label: "Freundschaften", desc: "Echte Freunde, nicht nur Kontakte" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [hyperfokus, setHyperfokus] = useState("");
  const [mood, setMood] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  // Rotate placeholder text
  useEffect(() => {
    if (step !== 2) return;
    const interval = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDER_ROTATIONS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [step]);

  function toggleGoal(id: string) {
    setGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  }

  function finish() {
    const data = { name, city, hyperfokus, mood, goals, completedAt: new Date().toISOString() };
    localStorage.setItem("hyperfokus_onboarding", JSON.stringify(data));
    toast("Fertig. Willkommen in der Truppe.");
    router.push("/feed");
  }

  function next() {
    if (step < 4) setStep(step + 1);
    else finish();
  }

  const canContinue = [
    name.trim().length > 0,
    city.length > 0,
    hyperfokus.trim().length > 0,
    mood.length > 0,
    goals.length > 0,
  ][step];

  const buttonLabels = ["Klar", "Weiter", "Das ist es", "Weiter", "Los geht\u2019s"];

  return (
    <div className="flex min-h-dvh flex-col items-center px-6 py-8">
      {/* Progress */}
      <div className="mb-8 flex w-full max-w-xs gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= step ? "bg-hf-primary" : "bg-border"
            }`}
          />
        ))}
      </div>

      <div className="flex w-full max-w-sm flex-1 flex-col">
        <div className="mb-2">
          <Logo />
        </div>

        {/* Step 0: Name */}
        {step === 0 && (
          <div className="mt-8 flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-semibold">Wie heißt du?</h2>
            <p className="text-sm text-muted-foreground">Nur dein Vorname. Reicht uns völlig.</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Vorname"
              className="h-12 rounded-xl border border-border bg-white px-4 text-base outline-none transition-all focus:border-hf-primary focus:ring-2 focus:ring-hf-primary/20"
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && canContinue && next()}
            />
          </div>
        )}

        {/* Step 1: City */}
        {step === 1 && (
          <div className="mt-8 flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-semibold">Wo bist du zuhause?</h2>
            <p className="text-sm text-muted-foreground">Damit wir dir Leute und Events in deiner Nähe zeigen können.</p>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-12 rounded-xl border border-border bg-white px-4 text-base outline-none transition-all focus:border-hf-primary focus:ring-2 focus:ring-hf-primary/20 appearance-none"
            >
              <option value="">Stadt wählen...</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        )}

        {/* Step 2: Hyperfokus */}
        {step === 2 && (
          <div className="mt-8 flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-semibold">Was ist gerade dein Hyperfokus?</h2>
            <p className="text-sm text-muted-foreground">Das Ding, das dich nicht loslässt. Egal wie random.</p>
            <input
              type="text"
              value={hyperfokus}
              onChange={(e) => setHyperfokus(e.target.value.slice(0, 100))}
              placeholder={PLACEHOLDER_ROTATIONS[placeholderIdx]}
              className="h-12 rounded-xl border border-border bg-white px-4 text-base outline-none transition-all focus:border-hf-primary focus:ring-2 focus:ring-hf-primary/20"
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && canContinue && next()}
            />
            <span className="text-xs text-muted-foreground text-right">{hyperfokus.length}/100</span>
          </div>
        )}

        {/* Step 3: Mood */}
        {step === 3 && (
          <div className="mt-8 flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-semibold">Wie geht&apos;s dir gerade?</h2>
            <p className="text-sm text-muted-foreground">Kein Urteil. Einfach so.</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {MOODS.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setMood(m.label)}
                  className={`flex items-center justify-center rounded-xl border-2 px-4 py-3 transition-all duration-200 ${
                    mood === m.label
                      ? "border-hf-primary bg-hf-primary/5 scale-[1.02]"
                      : "border-border bg-white hover:border-hf-primary/30"
                  }`}
                >
                  <span className="text-sm font-medium">{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Goals */}
        {step === 4 && (
          <div className="mt-8 flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-semibold">Was suchst du hier?</h2>
            <p className="text-sm text-muted-foreground">Mehrfachauswahl erlaubt. Alles ist valide.</p>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => toggleGoal(g.id)}
                  className={`flex flex-col items-start gap-1 rounded-xl border-2 p-3 text-left transition-all duration-200 ${
                    goals.includes(g.id)
                      ? "border-hf-primary bg-hf-primary/5"
                      : "border-border bg-white hover:border-hf-primary/30"
                  }`}
                >
                  <span className="text-sm font-semibold">{g.label}</span>
                  <span className="text-xs text-muted-foreground">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button */}
        <div className="mt-auto pt-8 pb-4">
          <button
            onClick={next}
            disabled={!canContinue}
            className="h-12 w-full rounded-xl bg-hf-primary text-base font-semibold text-white transition-all duration-200 hover:bg-hf-primary/90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {buttonLabels[step]}
          </button>
        </div>
      </div>
    </div>
  );
}
