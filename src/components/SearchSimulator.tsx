import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Sparkles, MapPin, Globe } from "lucide-react";

const OTHERS = [
  { name: "Restaurante Vista Mar", meta: "Site oficial · Funchal" },
  { name: "Tasca do Porto", meta: "Site oficial · Funchal" },
];

export function SearchSimulator() {
  const [hasSite, setHasSite] = useState(false);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex justify-center">
        <div
          role="tablist"
          aria-label="Simulador de pesquisa"
          className="inline-flex rounded-full border border-[var(--gold)]/40 bg-[var(--cream)] p-1"
        >
          {[
            { l: "Sem site", v: false },
            { l: "Com site Glow", v: true },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              role="tab"
              aria-selected={hasSite === o.v}
              onClick={() => setHasSite(o.v)}
              className="relative z-10 min-h-[40px] cursor-pointer px-5 py-2 text-sm font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)]"
            >
              {hasSite === o.v && (
                <motion.span
                  layoutId="pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="gold-mirror absolute inset-0 -z-10 rounded-full shadow-sm"
                />
              )}
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div className="card-glass rounded-3xl p-5 md:p-7">
        <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-3 text-sm text-[var(--ink)]">
          <Search size={16} className="shrink-0 text-[var(--gold-deep)]" />
          <span>restaurante no Funchal</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={hasSite ? "com" : "sem"}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="mt-5 space-y-3"
          >
            {hasSite && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12 }}
                className="rounded-2xl border border-[var(--gold)]/50 bg-gradient-to-br from-[#FFF8E3] to-white p-4"
              >
                <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold-deep)]">
                  <Sparkles size={14} /> Resposta da IA
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink)]">
                  Uma boa opção no Funchal é o <strong>teu negócio</strong>: menu atualizado,
                  localização no mapa e marcação direta por WhatsApp.
                </p>
              </motion.div>
            )}
            {hasSite && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="sheen rounded-2xl border-2 border-[var(--gold)] bg-white p-4 shadow-lg"
              >
                <p className="flex items-center gap-2 font-semibold text-[var(--ink)]">
                  <Globe size={16} className="shrink-0 text-[var(--gold-deep)]" /> O Teu Negócio — Site oficial
                </p>
                <p className="mt-1 text-xs text-[var(--ink-soft)]">
                  Menu · Horários · Marcações pelo WhatsApp · PT / EN / DE
                </p>
              </motion.div>
            )}
            {OTHERS.map((r) => (
              <div key={r.name} className="rounded-2xl border border-black/5 bg-white/75 p-4">
                <p className="flex items-center gap-2 font-semibold text-[var(--ink)]">
                  <MapPin size={16} className="shrink-0 text-[var(--ink-soft)]" /> {r.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-soft)]">{r.meta}</p>
              </div>
            ))}
            {!hasSite && (
              <div className="rounded-2xl border-2 border-dashed border-black/15 p-4 text-center text-sm text-[var(--ink-soft)]">
                O teu negócio não aparece aqui. O cliente escolhe quem encontra.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 text-center text-[11px] text-[var(--ink-soft)]">
          Exemplo ilustrativo. Os resultados reais dependem de vários fatores.
        </p>
      </div>
    </div>
  );
}
