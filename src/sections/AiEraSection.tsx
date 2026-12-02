import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Search, Sparkles, Bot } from "lucide-react";
import { AI_PILLARS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

const ICONS = { Search, Sparkles, Bot };
const TYPEWRITER_QUERY = "melhor restaurante no Funchal";

export function AiEraSection() {
  const demoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(demoRef, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();

  const [typedLength, setTypedLength] = useState(prefersReduced ? TYPEWRITER_QUERY.length : 0);
  const [showBubble, setShowBubble] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setTypedLength(TYPEWRITER_QUERY.length);
      setShowBubble(true);
      return;
    }
    if (!inView) return;

    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setTypedLength(idx);
      if (idx >= TYPEWRITER_QUERY.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setShowBubble(true), 240);
      }
    }, 42);

    return () => window.clearInterval(interval);
  }, [inView, prefersReduced]);

  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Ser encontrado em 2026
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Agora já não pesquisam só no Google. Também perguntam às IAs.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
            Cada vez mais pessoas perguntam ao ChatGPT, ao Gemini e a outras IAs &ldquo;qual é o
            melhor restaurante no Funchal?&rdquo;. As IAs respondem com base na informação clara que
            encontram online. Se o teu negócio não tem um site bem estruturado, é difícil ser
            mencionado.
          </p>
        </Reveal>

        {/* Barra de pesquisa com typewriter + resposta IA */}
        <div ref={demoRef} className="mx-auto mt-10 max-w-2xl">
          <div className="card-glass rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-3 rounded-full border border-[var(--gold)]/40 bg-white px-4 py-3 text-sm text-[var(--ink)]">
              <Search size={16} className="shrink-0 text-[var(--gold-deep)]" />
              <span className="min-h-[1.25rem] font-medium">
                {TYPEWRITER_QUERY.slice(0, typedLength)}
                {!showBubble && !prefersReduced && (
                  <span
                    className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[var(--gold-deep)] align-middle"
                    aria-hidden="true"
                  />
                )}
              </span>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={showBubble ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="sheen mt-4 rounded-2xl border border-[var(--gold)]/60 bg-gradient-to-br from-[#FFF8E3] via-[#FFFDF8] to-[#F7EBD3]/60 p-4 shadow-[0_14px_34px_-18px_rgba(140,106,31,0.5)]"
            >
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold-deep)]">
                <Sparkles size={14} /> Resposta da IA
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                Para jantar no Funchal, podes considerar espaços com ementa atualizada, horários
                confirmados e reservas diretas no site oficial.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 3 Cartões SEO, GEO, AIO */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AI_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[pillar.icon];
            return (
              <Reveal key={pillar.tag} delay={idx * 0.12}>
                <div className="card-glass flex h-full flex-col rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-semibold tabular-nums text-[var(--gold-deep)]">
                      {pillar.num}
                    </span>
                    <div className="gold-mirror inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--ink)] shadow-sm">
                      <Icon size={20} />
                    </div>
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-deep)]">
                    {pillar.tag}
                  </p>
                  <h3 className="font-display mt-1 text-2xl leading-snug text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Faixa dourada espelhada */}
        <Reveal delay={0.15} className="mt-10">
          <div className="gold-mirror sheen rounded-3xl px-6 py-7 text-center shadow-[0_20px_50px_-24px_rgba(140,106,31,0.55)]">
            <p className="font-display text-2xl font-semibold text-balance text-[var(--ink)] sm:text-3xl">
              &ldquo;Quem tem a informação mais clara é quem é recomendado.&rdquo;
            </p>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-[var(--ink-soft)] sm:text-sm">
            Ninguém pode garantir o 1.º lugar no Google nem a recomendação das IAs. O que fazemos é
            preparar tudo para te dar as melhores hipóteses.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
