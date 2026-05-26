"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Post } from "@/lib/demo-data";
import { timeAgo } from "@/lib/utils";
import { Avatar } from "./Avatar";

const REACTION_LABELS = {
  fuehlIch: "fühl ich",
  verstehe: "verstehe",
  hilfreich: "hilfreich",
} as const;

export function PostCard({ post }: { post: Post }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [clicked, setClicked] = useState<Record<string, boolean>>({});

  function toggleReaction(key: keyof typeof reactions) {
    setClicked((prev) => ({ ...prev, [key]: !prev[key] }));
    setReactions((prev) => ({
      ...prev,
      [key]: clicked[key] ? prev[key] - 1 : prev[key] + 1,
    }));
  }

  return (
    <article className="border-b border-border px-4 py-4">
      <div className="flex items-start gap-3">
        <Avatar name={post.author} />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-sm">{post.author}</span>
            <span className="text-xs text-muted-foreground">
              {post.city} · {timeAgo(post.hoursAgo)}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed">{post.text}</p>

          <div className="mt-3 flex items-center gap-1 flex-wrap">
            {(Object.keys(REACTION_LABELS) as Array<keyof typeof REACTION_LABELS>).map((key) => (
              <button
                key={key}
                onClick={() => toggleReaction(key)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                  clicked[key]
                    ? "bg-hf-primary/10 text-hf-primary"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {REACTION_LABELS[key]}
                <span className="tabular-nums">{reactions[key]}</span>
              </button>
            ))}
            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
              <MessageCircle size={14} />
              {post.comments}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
