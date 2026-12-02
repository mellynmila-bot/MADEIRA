import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { LOSING_ITEMS } from "../data";
import { Reveal } from "../components/Reveal";
import { SearchSimulator } from "../components/SearchSimulator";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function LosingSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            O que estás a perder
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Cada pesquisa sem resposta é um cliente que vai para outro sítio.
          </h2>
        </Reveal>

        <ul className="mx-auto mt-10 max-w-2xl space-y-3.5">
          {LOSING_ITEMS.map((text, i) => (
            <motion.li
              key={text}
              initial={prefersReduced ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card-glass flex items-start gap-3.5 rounded-2xl px-5 py-4"
            >
              <span
                className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--ivory)] text-[var(--gold-deep)]"
                aria-hidden="true"
              >
                <X size={14} strokeWidth={2.5} />
              </span>
              <span className="text-sm leading-relaxed text-[var(--ink)] sm:text-base">{text}</span>
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.15} className="mt-14">
          <h3 className="font-display mb-6 text-center text-2xl text-[var(--ink)] sm:text-3xl">
            Vê a diferença numa pesquisa
          </h3>
          <SearchSimulator />
        </Reveal>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
