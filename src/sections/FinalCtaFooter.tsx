import { CONTACT, hasRealEmail, waLink } from "../contact";
import { GlowMark } from "../components/GlowMark";
import { GoldButton } from "../components/GoldButton";
import { Reveal } from "../components/Reveal";

export function FinalCtaFooter() {
  return (
    <>
      <section className="relative bg-[var(--cream)] px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="gold-mirror sheen relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-[0_30px_70px_-28px_rgba(140,106,31,0.65)] sm:px-12 md:py-20">
              <div
                className="pointer-events-none absolute inset-3 rounded-[26px] border border-white/45"
                aria-hidden="true"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2 className="font-display text-3xl leading-[1.08] font-semibold text-balance text-[var(--ink)] sm:text-5xl">
                  Vamos pôr o teu negócio no mapa?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ink)]/85 md:text-lg">
                  Envia-nos uma mensagem com o nome do teu negócio. Mostramos-te como o teu site
                  pode ficar.
                </p>
                <div className="mt-8">
                  <GoldButton href={waLink} variant="ivory">
                    Falar no WhatsApp
                  </GoldButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--gold)]/25 bg-[var(--ivory)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:px-6 md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <GlowMark size={36} />
            <span className="text-sm font-medium text-[var(--ink)]">
              Glow Sites · Sites para negócios da Madeira 🇧🇷🇵🇹
            </span>
          </div>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[var(--ink-soft)]"
            aria-label="Links do rodapé"
          >
            <a href="#porque" className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4">
              Porquê
            </a>
            <a href="#projetos" className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4">
              Projetos
            </a>
            <a href="#faq" className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4">
              FAQ
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4"
            >
              WhatsApp
            </a>
            {hasRealEmail && (
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4"
              >
                {CONTACT.email}
              </a>
            )}
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold-deep)] hover:underline underline-offset-4"
            >
              @glow.websites
            </a>
          </nav>

          <p className="text-xs text-[var(--ink-soft)]">© 2026 Glow Sites</p>
        </div>
      </footer>
    </>
  );
}
