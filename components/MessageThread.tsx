"use client";

import { useState } from "react";
import { ArrowLeft, Send, Info } from "lucide-react";
import type { Conversation } from "@/lib/demo-data";
import { Avatar } from "./Avatar";

interface MessageThreadProps {
  conversation: Conversation;
  onBack: () => void;
}

export function MessageThread({ conversation, onBack }: MessageThreadProps) {
  const [messages, setMessages] = useState(conversation.messages);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "me" as const, text: input.trim(), time: "Gerade eben" },
    ]);
    setInput("");
  }

  return (
    <div className="flex flex-col h-[calc(100dvh-72px)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <Avatar name={conversation.name} size="sm" />
        <span className="font-semibold">{conversation.name}</span>
      </div>

      {/* Antwort-Hinweis */}
      <div className="flex items-center gap-2 bg-hf-warm/50 px-4 py-2.5 text-xs text-muted-foreground">
        <Info size={14} className="shrink-0" />
        {conversation.antworthinweis}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.from === "me"
                  ? "bg-hf-primary text-white rounded-br-md"
                  : "bg-muted rounded-bl-md"
              }`}
            >
              <p>{msg.text}</p>
              <p className={`mt-1 text-[10px] ${msg.from === "me" ? "text-white/60" : "text-muted-foreground"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Nachricht schreiben..."
            className="flex-1 rounded-full border border-border bg-muted/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-hf-primary focus:ring-2 focus:ring-hf-primary/20"
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-hf-primary text-white transition-all duration-200 hover:bg-hf-primary/90 disabled:opacity-40"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
