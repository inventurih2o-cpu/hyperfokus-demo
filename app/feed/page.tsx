"use client";

import { useState } from "react";
import { posts, ROOMS } from "@/lib/demo-data";
import { PostCard } from "@/components/PostCard";
import { Logo } from "@/components/Logo";

export default function FeedPage() {
  const [activeRoom, setActiveRoom] = useState<(typeof ROOMS)[number]["id"]>("hyperfokus-talk");

  const filtered = posts.filter((p) => p.room === activeRoom);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm px-4 pt-4 pb-0">
        <div className="mb-3">
          <Logo />
        </div>
        <div className="flex gap-1 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-none">
          {ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                activeRoom === room.id
                  ? "bg-hf-primary text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {room.label}
            </button>
          ))}
        </div>
      </header>

      {/* Posts */}
      <div>
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
