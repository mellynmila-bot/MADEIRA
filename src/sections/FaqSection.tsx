import { FAQS } from "../data";
import { FAQItem } from "../components/FAQItem";
import { Reveal } from "../components/Reveal";
import { GoldButton } from "../components/GoldButton";
import { waLink } from "../contact";

export function FaqSection() {
  return (
    <section id="faq" className="relative bg-[var(--ivory)] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-deep)]">
            Perguntas frequentes
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.1] text-balance text-[var(--ink)] sm:text-4xl md:text-5xl">
            Tira as tuas dúvidas.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => (
            <Reveal key={item.q} delay={Math.min(idx * 0.04, 0.25)}>
              <FAQItem q={item.q} a={item.a} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <GoldButton href={waLink}>Quero o meu site</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
