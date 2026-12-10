"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "cn";
import { useMessages } from "@/content/i18n";

type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items?: readonly FaqItem[] }) {
  const t = useMessages();
  const faqs = items ?? t.faqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div
            key={faq.question}
            className={cn(
              "bg-surface-container-lowest rounded-2xl ring-1 transition-all duration-300",
              isOpen
                ? "ring-primary-container/40 shadow-lg shadow-primary-container/5"
                : "ring-outline-variant/40 hover:ring-outline-variant dark:ring-white/10",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left md:p-6"
            >
              <h3 className="text-on-surface text-base font-semibold md:text-lg">
                {faq.question}
              </h3>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                  isOpen
                    ? "bg-primary-container rotate-45 text-white"
                    : "bg-surface-container text-on-surface-variant",
                )}
              >
                <Plus className="size-4" strokeWidth={2} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-body-md text-on-surface-variant px-5 pb-6 leading-relaxed md:px-6">
                    {faq.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
