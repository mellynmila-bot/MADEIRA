import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PUBLISHED_FEEDBACKS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function FeedbacksSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const total = PUBLISHED_FEEDBACKS.length;

  useEffect(() => {
    if (total <= 1 || paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [total, paused, prefersReduced]);

  if (total === 0) return null;

  const current = PUBLISHED_FEEDBACKS[index];

  return (
    <section className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Quem já confiou
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            O que dizem os clientes da Glow.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            className="mx-auto max-w-3xl"
          >
            <AnimatePresence mode="wait">
              <motion.article
                key={`${current.name}-${index}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="card-glass relative rounded-3xl p-7 sm:p-10"
              >
                <span
                  className="font-display block text-6xl leading-none text-[var(--gold)] select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-1 text-base leading-relaxed text-[var(--ink)] sm:text-lg md:text-xl">
                  {current.text}
                </blockquote>
                <footer className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--gold)]/20 pt-4">
                  <div>
                    <p className="font-display text-xl font-semibold text-[var(--ink)]">
                      {current.name}
                    </p>
                    <p className="text-xs text-[var(--ink-soft)] sm:text-sm">{current.business}</p>
                  </div>
                  {total > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
                        aria-label="Feedback anterior"
                        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/40 bg-white/80 text-[var(--ink)] transition-colors hover:bg-[var(--cream)]"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIndex((prev) => (prev + 1) % total)}
                        aria-label="Próximo feedback"
                        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/40 bg-white/80 text-[var(--ink)] transition-colors hover:bg-[var(--cream)]"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  )}
                </footer>
              </motion.article>
            </AnimatePresence>

            {total > 1 && (
              <div className="mt-5 flex items-center justify-center gap-2" aria-label="Selecionar feedback">
                {PUBLISHED_FEEDBACKS.map((fb, idx) => (
                  <button
                    key={fb.name}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`Ver feedback ${idx + 1} de ${total}`}
                    aria-current={idx === index ? "true" : undefined}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === index
                        ? "w-7 bg-[var(--gold-deep)]"
                        : "w-2.5 bg-[var(--gold)]/35 hover:bg-[var(--gold)]/65"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
