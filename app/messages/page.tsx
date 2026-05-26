"use client";

import { useState } from "react";
import { conversations } from "@/lib/demo-data";
import { Avatar } from "@/components/Avatar";
import { MessageThread } from "@/components/MessageThread";
import { PremiumLock } from "@/components/PremiumLock";
import { Logo } from "@/components/Logo";

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState<string | null>(null);

  const active = conversations.find((c) => c.id === activeConv);

  if (active) {
    return <MessageThread conversation={active} onBack={() => setActiveConv(null)} />;
  }

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm px-4 py-4">
        <Logo />
        <h2 className="mt-2 text-lg font-semibold">Nachrichten</h2>
        <p className="text-sm text-muted-foreground">Echte Gespräche, kein Smalltalk.</p>
      </header>

      <PremiumLock
        title="Nachrichten brauchen Plus."
        description="Direkte Nachrichten sind ein geschützter Raum. Kein Spam, kein Druck. Nur echte Gespräche."
      >
        <div className="divide-y divide-border">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConv(conv.id)}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/50"
            >
              <div className="relative">
                <Avatar name={conv.name} />
                {conv.unread && (
                  <div className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-hf-accent" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between">
                  <span className={`text-sm ${conv.unread ? "font-bold" : "font-semibold"}`}>
                    {conv.name}
                  </span>
                </div>
                <p className={`text-sm truncate ${conv.unread ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </PremiumLock>
    </div>
  );
}
