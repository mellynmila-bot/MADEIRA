import type { Project } from "../data";

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <div className="relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--gold)]/40 bg-white shadow-[0_18px_50px_-20px_rgba(140,106,31,0.45)] md:w-[340px]">
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#faf6ee] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#e8c9c9]" />
        <span className="h-2 w-2 rounded-full bg-[#ecdcb0]" />
        <span className="h-2 w-2 rounded-full bg-[#cfe0c9]" />
        <span className="ml-2 truncate rounded-full bg-white px-3 py-0.5 text-[10px] text-[var(--ink-soft)]">
          {p.name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, "")}
          .pt
        </span>
      </div>
      <div
        className="p-4"
        style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to}33)` }}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--gold-deep)]">
          {p.niche}
        </p>
        <h3 className="font-display mt-1 text-2xl leading-tight text-[var(--ink)]">{p.name}</h3>
        <p className="text-xs text-[var(--ink-soft)]">{p.city}, Madeira</p>
        <div className="mt-4 space-y-1.5" aria-hidden="true">
          <div className="h-2 w-4/5 rounded bg-black/10" />
          <div className="h-2 w-3/5 rounded bg-black/10" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="truncate rounded-full bg-[var(--ink)] px-3 py-1 text-[10px] font-semibold text-white">
            {p.line}
          </span>
          <span className="shrink-0 text-[9px] font-semibold uppercase tracking-widest text-[var(--ink-soft)]">
            Conceito
          </span>
        </div>
      </div>
    </div>
  );
}
