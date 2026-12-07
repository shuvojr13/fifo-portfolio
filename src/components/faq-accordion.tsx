"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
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
        return (
          <button
            key={faq.question}
            type="button"
            onClick={() => setOpenIndex(isOpen ? null : index)}
            className="card-glow w-full cursor-pointer rounded-2xl border border-sky-200/40 bg-surface-container-lowest/90 p-5 text-left backdrop-blur-sm transition-colors duration-200 hover:border-violet-300/50 dark:border-white/10 md:p-6"
            aria-expanded={isOpen}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-headline-md text-on-surface text-base md:text-lg">
                {faq.question}
              </h3>
              <ChevronDown
                className={cn(
                  "text-secondary size-5 shrink-0 transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
                strokeWidth={1.75}
              />
            </div>
            {isOpen && (
              <div className="text-body-md text-on-surface-variant mt-4 border-t border-outline-variant/25 pt-4 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
