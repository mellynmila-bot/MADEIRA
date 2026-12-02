import { motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { waLink } from "../contact";

export function WhatsAppFloat() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={prefersReduced ? false : { scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.0, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
    >
      {!prefersReduced && (
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" aria-hidden="true" />
      )}
      <MessageCircle className="relative" size={26} />
    </motion.a>
  );
}
