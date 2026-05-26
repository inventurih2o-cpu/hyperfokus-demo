"use client";

export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const textClass =
    size === "large"
      ? "text-4xl sm:text-5xl"
      : "text-xl";

  return (
    <span className={`${textClass} font-bold tracking-tight`}>
      <span className="text-hf-primary">Hyper</span>
      <span className="text-hf-accent">fokus</span>
    </span>
  );
}
