import { motion, useReducedMotion } from "motion/react";
import { STEPS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function HowItWorksSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Simples e rápido
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Do primeiro contacto ao teu site no ar.
          </h2>
        </Reveal>

        <div className="relative mt-14">
          {/* Linha dourada horizontal (desktop) */}
          <div
            className="pointer-events-none absolute top-7 left-[12.5%] right-[12.5%] hidden h-[2px] overflow-hidden bg-[var(--gold)]/20 md:block"
            aria-hidden="true"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="gold-mirror h-full w-full"
            />
          </div>

          {/* Linha dourada vertical (telemóvel) */}
          <div
            className="pointer-events-none absolute top-7 bottom-7 left-7 w-[2px] overflow-hidden bg-[var(--gold)]/20 md:hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
              className="gold-mirror h-full w-full"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.12}>
                <div className="relative flex items-start gap-5 md:flex-col md:items-center md:text-center">
                  <div className="gold-mirror sheen relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-2xl font-bold tabular-nums text-[var(--ink)] shadow-[0_12px_28px_-10px_rgba(140,106,31,0.55)] ring-4 ring-[var(--ivory)]">
                    {step.num}
                  </div>
                  <div className="card-glass flex-1 rounded-2xl p-5 md:w-full">
                    <h3 className="font-display text-2xl text-[var(--ink)]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                      {step.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
