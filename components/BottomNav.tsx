"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Newspaper,
  CalendarDays,
  Heart,
  MessageCircle,
  User,
} from "lucide-react";

const tabs = [
  { href: "/feed", label: "Feed", icon: Newspaper },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/connections", label: "Connect", icon: Heart },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/profil/me", label: "Profil", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {tabs.map((tab) => {
          const isActive =
            pathname === tab.href || pathname.startsWith(tab.href + "/");
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex min-h-[56px] min-w-[56px] flex-1 flex-col items-center justify-center gap-0.5 py-2 transition-colors duration-200 ${
                isActive
                  ? "text-hf-primary"
                  : "text-hf-gray hover:text-hf-primary/70"
              }`}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
