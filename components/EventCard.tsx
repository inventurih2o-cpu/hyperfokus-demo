"use client";

import { useState } from "react";
import { CalendarDays, MapPin, Users, Star } from "lucide-react";
import type { Event } from "@/lib/demo-data";
import { Avatar } from "./Avatar";

export function EventCard({ event }: { event: Event }) {
  const [interested, setInterested] = useState(false);
  const [count, setCount] = useState(event.interested);

  function toggle() {
    setInterested(!interested);
    setCount((c) => (interested ? c - 1 : c + 1));
  }

  const typeBadge = {
    online: "bg-blue-100 text-blue-700",
    "vor-ort": "bg-green-100 text-green-700",
    hybrid: "bg-purple-100 text-purple-700",
  }[event.type];

  return (
    <article className="rounded-xl border border-border bg-white p-4 transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${typeBadge}`}>
              {event.type}
            </span>
          </div>
          <h3 className="font-semibold text-base leading-tight">{event.title}</h3>
        </div>
        <Avatar name={event.organizer} size="sm" />
      </div>

      <div className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <CalendarDays size={14} className="shrink-0" />
          <span>{event.date}, {event.time} Uhr</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} className="shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{event.description}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users size={14} />
          {count} interessiert
        </span>
        <button
          onClick={toggle}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
            interested
              ? "bg-hf-accent/10 text-hf-accent border border-hf-accent/30"
              : "bg-muted text-foreground hover:bg-muted/80"
          }`}
        >
          <Star size={14} fill={interested ? "currentColor" : "none"} />
          {interested ? "Interessiert" : "Interessiert?"}
        </button>
      </div>
    </article>
  );
}
