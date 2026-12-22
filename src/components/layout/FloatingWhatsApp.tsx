import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { whatsappLink } from "@/config/site";

export function FloatingWhatsApp() {
  const [hint, setHint] = useState(false);

  // Short "Écrivez-nous" hint a few seconds after the first load.
  useEffect(() => {
    const show = window.setTimeout(() => setHint(true), 2500);
    const hide = window.setTimeout(() => setHint(false), 8500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-30 flex items-center gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {hint ? (
          <motion.span
            initial={{ opacity: 0, x: 12, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            className="glass-card hidden rounded-full px-4 py-2.5 text-sm font-bold text-primary sm:block"
          >
            Une question ? Écrivez-nous
          </motion.span>
        ) : null}
      </AnimatePresence>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Prendre rendez-vous sur WhatsApp (nouvel onglet)"
        onMouseEnter={() => setHint(true)}
        onMouseLeave={() => setHint(false)}
        className="pulse-ring relative isolate flex size-14 ring-4 ring-white/80 items-center justify-center rounded-full bg-primary text-white shadow-[0_16px_40px_-12px_oklch(0.387_0.064_220.1/0.8)] transition-transform duration-300 hover:scale-105 sm:size-16"
      >
        <MessageCircle className="size-6 sm:size-7" aria-hidden="true" />
      </a>
    </div>
  );
}
