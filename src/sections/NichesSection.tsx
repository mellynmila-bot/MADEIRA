import { motion, useReducedMotion } from "motion/react";
import {
  Utensils,
  Home,
  Compass,
  PawPrint,
  Stethoscope,
  Scissors,
  Store,
  Wrench,
  Flower2,
  HeartHandshake,
  Camera,
  Briefcase,
} from "lucide-react";
import { NICHES } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

const ICONS = {
  Utensils,
  Home,
  Compass,
  PawPrint,
  Stethoscope,
  Scissors,
  Store,
  Wrench,
  Flower2,
  HeartHandshake,
  Camera,
  Briefcase,
};

export function NichesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Feito para a ilha
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Para todos os negócios da Madeira.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
            Do Funchal ao Porto Moniz, de Santana a Porto Santo. Se atendes clientes na ilha, o teu
            negócio pode ser encontrado.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {NICHES.map((niche, idx) => {
            const Icon = ICONS[niche.icon];
            return (
              <motion.div
                key={niche.label}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                  transition={
                    prefersReduced
                      ? undefined
                      : {
                          repeat: Infinity,
                          duration: 3.6 + (idx % 3) * 0.5,
                          delay: (idx % 4) * 0.35,
                          ease: "easeInOut",
                        }
                  }
                  className="card-glass flex items-center gap-3.5 rounded-2xl px-4 py-4"
                >
                  <span className="gold-mirror inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--ink)]">
                    <Icon size={18} />
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink)]">{niche.label}</span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
