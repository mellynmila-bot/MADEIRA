import { motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { COMPARISON_ROWS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function ComparisonSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Lado a lado
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Só redes sociais vs. site profissional Glow
          </h2>
        </Reveal>

        {/* Desktop 2-column comparison + responsive mobile cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Coluna Esquerda: Só redes sociais */}
          <Reveal delay={0.05}>
            <div className="h-full rounded-3xl border border-black/10 bg-[var(--cream)]/60 p-6 sm:p-7">
              <div className="border-b border-black/10 pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                  Alternativa comum
                </p>
                <h3 className="font-display mt-1 text-2xl text-[var(--ink)] sm:text-3xl">
                  Só redes sociais / WhatsApp
                </h3>
              </div>
              <ul className="mt-5 divide-y divide-black/5">
                {COMPARISON_ROWS.map((row, idx) => (
                  <motion.li
                    key={row.label}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="flex items-start gap-3 py-3.5"
                  >
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-black/10 text-[var(--ink-soft)]"
                      aria-hidden="true"
                    >
                      <X size={12} strokeWidth={2.5} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">{row.label}</p>
                      <p className="text-xs text-[var(--ink-soft)] sm:text-sm">{row.social}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Coluna Direita: Site Glow */}
          <Reveal delay={0.12}>
            <div className="sheen relative h-full rounded-3xl p-[2px] shadow-[0_24px_60px_-24px_rgba(140,106,31,0.55)] gold-mirror">
              <div className="h-full rounded-[22px] bg-[var(--ivory)] p-6 sm:p-7">
                <div className="border-b border-[var(--gold)]/25 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-deep)]">
                    Presença completa
                  </p>
                  <h3 className="font-display mt-1 text-2xl text-[var(--ink)] sm:text-3xl">
                    Site Glow
                  </h3>
                </div>
                <ul className="mt-5 divide-y divide-[var(--gold)]/15">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <motion.li
                      key={row.label}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.45, delay: idx * 0.05 + 0.08 }}
                      className="flex items-start gap-3 py-3.5"
                    >
                      <span
                        className="gold-mirror mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[var(--ink)]"
                        aria-hidden="true"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink)]">{row.label}</p>
                        <p className="text-xs font-medium text-[var(--gold-deep)] sm:text-sm">
                          {row.glow}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
