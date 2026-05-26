"use client";

import { events } from "@/lib/demo-data";
import { EventCard } from "@/components/EventCard";
import { Logo } from "@/components/Logo";

export default function EventsPage() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm px-4 py-4">
        <Logo />
        <h2 className="mt-2 text-lg font-semibold">Events</h2>
        <p className="text-sm text-muted-foreground">Treffen, Workshops, einfach da sein.</p>
      </header>

      <div className="flex flex-col gap-3 p-4">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
