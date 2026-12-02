import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { GlowMark } from "./GlowMark";
import { waLink } from "../contact";

const NAV_LINKS = [
  { href: "#porque", label: "Porquê" },
  { href: "#projetos", label: "Projetos" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const intro = document.getElementById("inicio");
    const threshold = intro ? intro.offsetHeight - window.innerHeight * 0.95 : window.innerHeight * 2.1;
    const shouldShow = latest >= threshold;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
      if (!shouldShow) setMenuOpen(false);
    }
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -72, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--gold)]/20 bg-[var(--ivory)]/88 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-2.5 sm:px-6">
            <a
              href="#inicio"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-deep)]"
            >
              <GlowMark size={32} />
              <span className="font-display text-xl font-semibold tracking-tight text-[var(--ink)]">
                Glow Sites
              </span>
            </a>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[var(--ink-soft)] underline-offset-4 transition-colors hover:text-[var(--gold-deep)] hover:underline whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold hidden !px-5 !py-2 text-xs sm:text-sm md:inline-flex items-center whitespace-nowrap shrink-0"
              >
                WhatsApp
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--gold)]/30 bg-white/70 text-[var(--ink)] md:hidden cursor-pointer"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden border-t border-[var(--gold)]/20 bg-[var(--ivory)]/98 md:hidden"
              >
                <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Menu telemóvel">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--ink)] hover:bg-[var(--cream)]"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="btn-gold mt-2 text-center text-sm"
                  >
                    WhatsApp
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
