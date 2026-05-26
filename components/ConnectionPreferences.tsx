"use client";

import { useState } from "react";
import { toast } from "sonner";

const GENDER_OPTIONS = [
  { id: "frauen", label: "Frauen" },
  { id: "maenner", label: "Männer" },
  { id: "alle", label: "Alle" },
];

const LOOKING_FOR = [
  { id: "dating", label: "Dating", desc: "Jemand, mit dem mehr gehen kann" },
  { id: "freundschaft", label: "Freundschaft", desc: "Echte Verbindung, ohne Druck" },
  { id: "beides", label: "Beides", desc: "Mal schauen was sich ergibt" },
];

const BODY_TYPES = [
  { id: "schlank", label: "Schlank" },
  { id: "sportlich", label: "Sportlich" },
  { id: "normal", label: "Normal" },
  { id: "kurvig", label: "Kurvig" },
  { id: "kraeftig", label: "Kräftig" },
  { id: "egal", label: "Kein Filter" },
];

interface ConnectionPreferencesProps {
  onComplete: () => void;
}

export function ConnectionPreferences({ onComplete }: ConnectionPreferencesProps) {
  const [step, setStep] = useState(0);
  const [gender, setGender] = useState("");
  const [ageMin, setAgeMin] = useState(22);
  const [ageMax, setAgeMax] = useState(65);
  const [lookingFor, setLookingFor] = useState("");
  const [bodyTypes, setBodyTypes] = useState<string[]>([]);

  function toggleBody(id: string) {
    if (id === "egal") {
      setBodyTypes(["egal"]);
      return;
    }
    setBodyTypes((prev) => {
      const without = prev.filter((b) => b !== "egal");
      return without.includes(id) ? without.filter((b) => b !== id) : [...without, id];
    });
  }

  function finish() {
    const prefs = { gender, ageMin, ageMax, lookingFor, bodyTypes };
    localStorage.setItem("hyperfokus_connection_prefs", JSON.stringify(prefs));
    toast("Gespeichert. Hier sind deine Vorschläge.");
    onComplete();
  }

  const canContinue = [
    gender.length > 0,
    true,
    lookingFor.length > 0,
    bodyTypes.length > 0,
  ][step];

  return (
    <div className="p-6 max-w-sm mx-auto">
      <div className="mb-6 flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= step ? "bg-hf-accent" : "bg-border"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Wen suchst du?</h2>
          <p className="text-sm text-muted-foreground">Direkt und ehrlich. Wie alles hier.</p>
          <div className="flex flex-col gap-2">
            {GENDER_OPTIONS.map((g) => (
              <button
                key={g.id}
                onClick={() => setGender(g.id)}
                className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                  gender === g.id
                    ? "border-hf-accent bg-hf-accent/5"
                    : "border-border bg-white hover:border-hf-accent/30"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Alter</h2>
          <p className="text-sm text-muted-foreground">Welche Altersspanne passt für dich?</p>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">Von</label>
              <input
                type="number"
                value={ageMin}
                onChange={(e) => setAgeMin(Math.max(18, Math.min(99, Number(e.target.value))))}
                className="h-12 w-full rounded-xl border border-border bg-white px-4 text-base text-center outline-none transition-all focus:border-hf-accent focus:ring-2 focus:ring-hf-accent/20"
              />
            </div>
            <span className="text-muted-foreground mt-5">bis</span>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">Bis</label>
              <input
                type="number"
                value={ageMax}
                onChange={(e) => setAgeMax(Math.max(ageMin, Math.min(99, Number(e.target.value))))}
                className="h-12 w-full rounded-xl border border-border bg-white px-4 text-base text-center outline-none transition-all focus:border-hf-accent focus:ring-2 focus:ring-hf-accent/20"
              />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground">{ageMin} bis {ageMax} Jahre</p>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Was suchst du?</h2>
          <p className="text-sm text-muted-foreground">Keine falschen Versprechen. Sag was Sache ist.</p>
          <div className="flex flex-col gap-2">
            {LOOKING_FOR.map((l) => (
              <button
                key={l.id}
                onClick={() => setLookingFor(l.id)}
                className={`flex flex-col items-start rounded-xl border-2 px-4 py-3 text-left transition-all duration-200 ${
                  lookingFor === l.id
                    ? "border-hf-accent bg-hf-accent/5"
                    : "border-border bg-white hover:border-hf-accent/30"
                }`}
              >
                <span className="text-sm font-semibold">{l.label}</span>
                <span className="text-xs text-muted-foreground">{l.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Körpertyp</h2>
          <p className="text-sm text-muted-foreground">Anziehung ist Anziehung. Mehrfachauswahl möglich.</p>
          <div className="grid grid-cols-2 gap-2">
            {BODY_TYPES.map((b) => (
              <button
                key={b.id}
                onClick={() => toggleBody(b.id)}
                className={`rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  bodyTypes.includes(b.id)
                    ? "border-hf-accent bg-hf-accent/5"
                    : "border-border bg-white hover:border-hf-accent/30"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={() => (step < 3 ? setStep(step + 1) : finish())}
          disabled={!canContinue}
          className="h-12 w-full rounded-xl bg-hf-accent text-base font-semibold text-white transition-all duration-200 hover:bg-hf-accent/90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {step < 3 ? "Weiter" : "Zeig mir Leute"}
        </button>
      </div>
    </div>
  );
}
