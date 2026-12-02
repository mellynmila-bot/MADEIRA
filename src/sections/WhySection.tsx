import { Search, ShieldCheck, MessageCircle, KeyRound, Languages } from "lucide-react";
import { WHY_ITEMS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

const ICONS = {
  Search,
  ShieldCheck,
  MessageCircle,
  KeyRound,
  Languages,
};

export function WhySection() {
  return (
    <section id="porque" className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            A importância de ter um site
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Hoje, quem não está na internet, não existe para quem procura.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
            Na Madeira, muita gente decide onde ir, comer, ficar ou comprar no telemóvel, muitas
            vezes ainda antes de sair de casa — e muitos visitantes pesquisam na ilha antes de
            chegar. O teu site é a tua montra aberta 24 horas por dia.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-6">
          {WHY_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.icon];
            const spanClass = idx < 3 ? "md:col-span-2" : "md:col-span-3";
            return (
              <Reveal key={item.title} delay={idx * 0.1} className={spanClass}>
                <div className="card-glass h-full rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7">
                  <div className="gold-mirror inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--ink)] shadow-sm">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="font-display mt-5 text-2xl leading-snug text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                    {item.text}
                  </p>
                </div>
              </Reveal>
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
