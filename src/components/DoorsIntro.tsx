import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { PROJECTS } from "../data";
import { MarqueeRow } from "./MarqueeRow";
import { GlowMark } from "./GlowMark";
import { GoldButton } from "./GoldButton";
import { waLink } from "../contact";

export function DoorsIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: prefersReduced ? 300 : 80,
    damping: prefersReduced ? 40 : 22,
    mass: 0.4,
  });

  const leftX = useTransform(p, [0.06, 0.55], ["0%", "-101%"]);
  const rightX = useTransform(p, [0.06, 0.55], ["0%", "101%"]);
  const logoOpacity = useTransform(p, [0.02, 0.28], [1, 0]);
  const logoScale = useTransform(p, [0, 0.3], [1, 1.5]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const stageScale = useTransform(p, [0.2, 0.7], [1.18, 1]);
  const stageOpacity = useTransform(p, [0.1, 0.45], [0.35, 1]);
  const stageBlur = useTransform(p, [0.65, 0.9], ["blur(0px)", "blur(3px)"]);
  const veil = useTransform(p, [0.65, 0.9], [0, 0.78]);
  const heroOpacity = useTransform(p, [0.72, 0.92], [0, 1]);
  const heroY = useTransform(p, [0.72, 0.92], [40, 0]);

  return (
    <section ref={ref} id="inicio" className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[var(--cream)]">
        {/* Carrosséis infinitos (por trás das portas) */}
        <motion.div
          style={{
            scale: prefersReduced ? 1 : stageScale,
            opacity: stageOpacity,
            filter: prefersReduced ? "blur(1.5px)" : stageBlur,
          }}
          className="absolute inset-0 flex flex-col justify-center gap-5"
          aria-hidden="true"
        >
          <MarqueeRow items={PROJECTS} />
          <MarqueeRow items={[...PROJECTS].reverse()} reverse />
          <MarqueeRow items={[...PROJECTS.slice(3), ...PROJECTS.slice(0, 3)]} />
        </motion.div>

        {/* Véu claro para o texto ler bem */}
        <motion.div
          style={{ opacity: veil }}
          className="absolute inset-0 z-[5] bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.97),rgba(247,240,228,0.84))]"
        />

        {/* Hero */}
        <motion.div
          style={{ opacity: heroOpacity, y: prefersReduced ? 0 : heroY }}
          className="absolute inset-0 z-10 grid place-items-center px-6 text-center"
        >
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-deep)]">
              Glow Sites · Madeira
            </p>
            <h1 className="font-display text-[2.45rem] leading-[1.06] text-balance text-[var(--ink)] sm:text-5xl md:text-7xl">
              O teu negócio na Madeira merece ser{" "}
              <em className="gold-text not-italic font-semibold">encontrado</em>.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              Sites profissionais para negócios da ilha, prontos em 24h, com domínio e alojamento
              incluídos — preparados para o Google e para as inteligências artificiais.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <GoldButton href={waLink}>Quero o meu site</GoldButton>
              <a
                href="#porque"
                className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[var(--gold-deep)] underline-offset-4 hover:underline"
              >
                Ver porque faz diferença ↓
              </a>
            </div>
          </div>
        </motion.div>

        {/* Portas douradas espelhadas */}
        <motion.div
          style={{ x: leftX }}
          className="door door-left pointer-events-none absolute left-0 top-0 z-20 h-full w-1/2"
          aria-hidden="true"
        />
        <motion.div
          style={{ x: rightX }}
          className="door door-right pointer-events-none absolute right-0 top-0 z-20 h-full w-1/2"
          aria-hidden="true"
        />

        {/* Logótipo central */}
        <motion.div
          style={{ opacity: logoOpacity, scale: prefersReduced ? 1 : logoScale }}
          className="pointer-events-none absolute inset-0 z-30 grid place-items-center"
          aria-hidden="true"
        >
          <GlowMark size={146} />
        </motion.div>

        {/* Dica de entrada */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-8 left-0 right-0 z-30 flex flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.25em] text-white drop-shadow"
          aria-hidden="true"
        >
          <span>Desliza para entrar</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ChevronDown size={20} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
