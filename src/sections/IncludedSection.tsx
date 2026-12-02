import { Check, Zap } from "lucide-react";
import { INCLUDED_ITEMS } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function IncludedSection() {
  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Tudo pronto
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Entregamos o site completo, pronto a usar.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="card-glass rounded-3xl p-6 sm:p-10">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="gold-mirror mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[var(--ink)]"
                    aria-hidden="true"
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-[var(--ink)] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Destaque Vercel */}
            <div className="sheen mt-8 rounded-2xl border border-[var(--gold)]/60 bg-gradient-to-br from-[#FFF8E3] via-[var(--ivory)] to-[#F7EBD3]/70 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="gold-mirror inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[var(--ink)] shadow-sm">
                  <Zap size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-deep)]">
                    Tecnologia Vercel incluída
                  </p>
                  <h3 className="font-display mt-1 text-2xl leading-snug text-[var(--ink)]">
                    O teu site fica alojado na Vercel — sem mensalidades de domínio nem hospedagem.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                    Utilizamos a Vercel, a melhor tecnologia do mercado atual para sites rápidos,
                    seguros e sempre disponíveis. Já oferecemos o alojamento na Vercel e o domínio
                    incluídos, para que não tenhas de pagar mensalidades por fora nem preocupar-te
                    com servidores.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18} className="mt-8 text-center">
          <p className="text-sm text-[var(--ink-soft)] sm:text-base">
            O que está incluído pode variar consoante o teu negócio. Falamos e ajustamos.
          </p>
          <div className="mt-7">
            <GoldButton href={waLink}>Pedir proposta pelo WhatsApp</GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
