"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useMessages } from "@/content/i18n";

export function BackToTop() {
  const t = useMessages();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label={t.nav.backToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3 }}
          className="bg-primary-container fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full text-white shadow-lg shadow-primary-container/30 transition-colors hover:bg-primary"
        >
          <ArrowUp className="size-5" strokeWidth={2} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
