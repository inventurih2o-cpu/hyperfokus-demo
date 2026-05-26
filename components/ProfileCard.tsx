"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import type { Profile } from "@/lib/demo-data";
import { Avatar } from "./Avatar";

export function ProfileCard({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [visible, setVisible] = useState(true);
  const [matched, setMatched] = useState(false);

  if (!visible) return null;

  function handleVibed() {
    if (profile.hasVibedYou) {
      setMatched(true);
    } else {
      toast("Wir sagen Bescheid, sobald ihr beide auf derselben Frequenz seid.");
    }
  }

  function handleLater() {
    setVisible(false);
  }

  function handleMessage() {
    router.push("/messages");
  }

  if (matched) {
    return (
      <div className="rounded-xl border-2 border-hf-accent bg-hf-accent/5 p-6 text-center transition-all duration-300">
        <div className="flex justify-center">
          <Avatar name={profile.name} color={profile.avatarColor} size="lg" />
        </div>
        <h3 className="mt-4 text-lg font-bold">Ihr seid auf einer Frequenz!</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {profile.name} hat auch vibed. Schreib doch mal.
        </p>
        <button
          onClick={handleMessage}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-hf-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-hf-accent/90 active:scale-[0.98]"
        >
          <MessageCircle size={16} />
          Nachricht schreiben
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-white p-4 transition-all duration-200">
      <Link href={`/profil/${profile.id}`} className="flex items-start gap-3">
        <Avatar name={profile.name} color={profile.avatarColor} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold">{profile.name}</span>
            <span className="text-sm text-muted-foreground">{profile.age}, {profile.city}</span>
          </div>
          <div className="mt-1.5 inline-flex rounded-full bg-hf-accent/10 px-2.5 py-0.5 text-xs font-medium text-hf-accent">
            {profile.hyperfokus}
          </div>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{profile.wasSuche}</p>
        </div>
      </Link>

      <div className="mt-3 flex gap-2">
        <button
          onClick={handleVibed}
          className="flex-1 rounded-lg bg-hf-accent py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-hf-accent/90 active:scale-[0.98]"
        >
          vibed
        </button>
        <button
          onClick={handleLater}
          className="flex-1 rounded-lg bg-muted py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted/80 active:scale-[0.98]"
        >
          Vielleicht später
        </button>
      </div>
    </div>
  );
}
