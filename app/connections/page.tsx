"use client";

import { useSyncExternalStore } from "react";
import { profiles } from "@/lib/demo-data";
import { ProfileCard } from "@/components/ProfileCard";
import { PremiumLock } from "@/components/PremiumLock";
import { ConnectionPreferences } from "@/components/ConnectionPreferences";
import { Settings2 } from "lucide-react";
import { Logo } from "@/components/Logo";

const prefsListeners = new Set<() => void>();

function emitPrefsChange() {
  prefsListeners.forEach((l) => l());
}

function subscribePrefs(callback: () => void) {
  prefsListeners.add(callback);
  return () => { prefsListeners.delete(callback); };
}

function getPrefsSnapshot() {
  return localStorage.getItem("hyperfokus_connection_prefs");
}

function getPrefsServerSnapshot() {
  return null;
}

function filterProfiles(prefsJson: string) {
  try {
    const p = JSON.parse(prefsJson) as {
      gender: string;
      ageMin: number;
      ageMax: number;
    };
    return profiles.filter((profile) => {
      // Geschlecht filtern
      if (p.gender === "frauen" && profile.gender !== "w") return false;
      if (p.gender === "maenner" && profile.gender !== "m") return false;
      // Alter filtern
      if (profile.age < p.ageMin || profile.age > p.ageMax) return false;
      return true;
    });
  } catch {
    return profiles;
  }
}

export default function ConnectionsPage() {
  const prefs = useSyncExternalStore(subscribePrefs, getPrefsSnapshot, getPrefsServerSnapshot);
  const hasPrefs = !!prefs;
  const filtered = hasPrefs ? filterProfiles(prefs) : [];

  function resetPrefs() {
    localStorage.removeItem("hyperfokus_connection_prefs");
    emitPrefsChange();
  }

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          {hasPrefs && (
            <button
              onClick={resetPrefs}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted"
            >
              <Settings2 size={14} />
              Filter ändern
            </button>
          )}
        </div>
        <h2 className="mt-2 text-lg font-semibold">Connections</h2>
        <p className="text-sm text-muted-foreground">Menschen, die auf deiner Frequenz sind.</p>
      </header>

      <PremiumLock
        title="Connections brauchen Plus."
        description="Hier findest du Menschen, die dich verstehen. Ohne Smalltalk, ohne Masken. Werbefrei und geschützt."
      >
        {!hasPrefs ? (
          <ConnectionPreferences onComplete={emitPrefsChange} />
        ) : (
          <div className="flex flex-col gap-3 p-4">
            {filtered.length > 0 ? (
              filtered.map((profile) => (
                <ProfileCard key={profile.id} profile={profile} />
              ))
            ) : (
              <div className="flex flex-col items-center gap-3 py-8">
                <p className="text-sm text-muted-foreground">Keine Profile gefunden.</p>
                <button
                  onClick={resetPrefs}
                  className="rounded-lg bg-hf-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-hf-accent/90 active:scale-[0.98]"
                >
                  Filter ändern
                </button>
              </div>
            )}
          </div>
        )}
      </PremiumLock>
    </div>
  );
}
