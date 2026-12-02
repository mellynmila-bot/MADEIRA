import { useState } from "react";
import { Sparkles, Globe, HeartHandshake } from "lucide-react";
import { GlowMark } from "../components/GlowMark";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

const LANA_PHOTO_URL =
  "https://i.ibb.co/rG7xCgCK/Save-Clip-App-682078653-18090147668590610-3987365300427329293-n.jpg";

const BADGES = [
  { icon: Sparkles, label: "Design premium" },
  { icon: Globe, label: "Estratégia para Google e IAs" },
  { icon: HeartHandshake, label: "Atendimento próximo" },
];

export function AboutLanaSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Moldura dourada espelhada à esquerda (topo no telemóvel) */}
          <Reveal className="md:col-span-5">
            <div className="mx-auto max-w-sm">
              <div className="gold-mirror sheen relative rounded-[2rem] p-[3px] shadow-[0_24px_60px_-24px_rgba(140,106,31,0.55)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[29px] bg-[linear-gradient(155deg,#FFFDF8_0%,#F7F0E4_50%,#E9DDC8_100%)]">
                  {!imgError ? (
                    <img
                      src={LANA_PHOTO_URL}
                      alt="Lana Gonzalez, fundadora da Glow Sites"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <GlowMark size={132} />
                      <p className="font-display mt-6 text-2xl font-semibold text-[var(--ink)]">
                        Lana Gonzalez
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-deep)]">
                        Fundadora · Glow Sites
                      </p>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-3 rounded-[22px] border border-white/45"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Texto à direita */}
          <Reveal delay={0.12} className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
              Quem está por trás da Glow
            </p>
            <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
              Prazer, eu sou a Lana Gonzalez.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              Sou web designer e desenvolvedora. Depois de 5 anos a criar projetos no mercado
              corporativo para grandes empresas, decidi fundar a Glow Sites. Uno tecnologia de ponta
              e estratégia visual para trazer esse padrão de excelência a negócios locais — agora
              com foco nos negócios da Madeira, que merecem estar bem posicionados online.
              Acredito que um negócio pequeno pode ter uma presença digital de grande marca. O teu
              site não é só uma página: é a tua montra, a tua credibilidade e uma forma de seres
              encontrado.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {BADGES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="card-glass flex items-center gap-2.5 rounded-2xl px-3.5 py-3"
                >
                  <span className="gold-mirror inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--ink)]">
                    <Icon size={15} />
                  </span>
                  <span className="text-xs font-semibold leading-snug text-[var(--ink)]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <GoldButton href={waLink}>Falar com a Lana</GoldButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
