"use client";

import { Quote } from "lucide-react";
import { WorkGallery } from "@/components/work-gallery";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { SectionHeading } from "@/components/section-shell";
import { CtaBanner, PageHero, cardClass } from "@/components/ui-kit";
import { useMessages } from "@/content/i18n";

export default function WorkPage() {
  const t = useMessages();
  const w = t.workPage;

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow={w.eyebrow}
        title={w.title}
        body={w.body}
        aside={
          <div className={`flex items-center gap-4 px-6 py-5 ${cardClass}`}>
            <span className="text-primary-container dark:text-primary text-4xl font-bold tabular-nums">
              {t.portfolio.projects.length}
            </span>
            <span className="text-caption text-on-surface-variant max-w-[10rem] leading-snug font-medium tracking-wider uppercase">
              {w.archiveEyebrow} · {w.archiveTitle}
            </span>
          </div>
        }
      />

      <div className="pt-12 md:pt-16">
        <WorkGallery />
      </div>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-5xl px-margin-desktop">
          <SectionHeading
            eyebrow={w.principlesEyebrow}
            title={w.principlesTitle}
            align="center"
          />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {w.principles.map((item) => (
              <MotionItem key={item.id} className={`p-7 ${cardClass}`}>
                <span className="bg-primary-container/10 text-primary-container dark:text-primary inline-flex size-10 items-center justify-center rounded-full text-sm font-bold">
                  {item.id}
                </span>
                <h3 className="text-headline-md text-on-surface mt-4">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {item.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-4xl px-margin-desktop py-24">
        <MotionDiv
          variant="blurIn"
          className={`px-8 py-14 text-center md:px-14 ${cardClass}`}
        >
          <Quote className="text-primary-container/40 mx-auto mb-6 size-10" strokeWidth={1.25} />
          <blockquote className="text-on-surface text-xl leading-relaxed font-medium tracking-tight text-balance md:text-2xl">
            “{t.portfolio.testimonial.quote}”
          </blockquote>
          <div className="mt-8 flex flex-col items-center">
            <div className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-[var(--brand-green)] to-[var(--brand-red)]" />
            <cite className="text-label-md text-on-surface font-semibold not-italic">
              {t.portfolio.testimonial.name}
            </cite>
            <span className="text-caption text-on-surface-variant mt-1">
              {t.portfolio.testimonial.role}
            </span>
          </div>
        </MotionDiv>
      </MotionSection>

      <section className="w-full pb-24">
        <CtaBanner
          eyebrow={t.company.availability}
          title={w.ctaTitle}
          body={w.ctaBody}
          primary={{ href: "/contact", label: w.ctaPrimary }}
          secondary={{ href: "/about", label: t.nav.about }}
        />
      </section>
    </div>
  );
}
