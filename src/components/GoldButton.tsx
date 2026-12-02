import type { ReactNode } from "react";

export function GoldButton({
  href,
  children,
  className = "",
  variant = "gold",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "gold" | "ivory";
}) {
  const baseClass =
    variant === "ivory"
      ? "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--ivory)] px-7 py-4 text-sm font-bold tracking-[0.01em] text-[var(--gold-deep)] shadow-[0_14px_34px_-10px_rgba(43,36,24,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] whitespace-nowrap shrink-0"
      : "btn-gold inline-flex items-center justify-center gap-2 text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} ${className}`}
    >
      {children}
    </a>
  );
}
