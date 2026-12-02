import { PROJECTS } from "../data";
import { MarqueeRow } from "../components/MarqueeRow";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function ProjectsSection() {
  return (
    <section id="projetos" className="relative overflow-hidden bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Exemplos
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Vê como o teu negócio pode ficar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
            Conceitos criados para negócios da Madeira. Cada site é feito à medida.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 space-y-5">
        <MarqueeRow items={PROJECTS} pauseOnHover />
        <MarqueeRow items={[...PROJECTS].reverse()} reverse pauseOnHover />
      </div>

      <Reveal delay={0.18} className="mt-12 px-5 text-center">
        <GoldButton href={waLink}>Quero um destes para o meu negócio</GoldButton>
      </Reveal>
    </section>
  );
}
