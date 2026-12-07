"use client";

import Link from "next/link";
import { Quote } from "lucide-react";
import { WorkGallery } from "@/components/work-gallery";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { useMessages } from "@/content/i18n";

export default function WorkPage() {
  const t = useMessages();
  const w = t.workPage;

  return (
    <div className="flex w-full flex-col">
      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop pt-12 pb-16 md:pt-20 md:pb-24">
        <MotionDiv className="flex flex-col justify-between gap-space-lg md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-secondary mb-space-sm flex items-center gap-space-xs">
              <span className="bg-primary-container h-1.5 w-1.5 rounded-full" />
              <span className="text-caption text-on-surface-variant font-medium tracking-widest uppercase">
                {w.eyebrow}
              </span>
            </div>
            <h1 className="text-display-lg text-on-surface tracking-tight font-semibold">
              {w.title}
            </h1>
            <p className="text-body-lg text-on-surface-variant mt-space-md max-w-xl leading-relaxed">
              {w.body}
            </p>
          </div>
          <div className="flex items-center gap-space-sm">
            <span className="text-caption text-on-surface-variant tracking-wider uppercase">
              {w.archiveEyebrow}
            </span>
            <span className="text-outline-variant text-caption">/</span>
            <span className="text-caption text-secondary font-medium">
              {t.portfolio.projects.length} {w.archiveTitle}
            </span>
          </div>
        </MotionDiv>
      </MotionSection>

      <WorkGallery />

      <MotionSection className="bg-surface-container-low my-8 w-full py-24">
        <div className="mx-auto max-w-4xl px-margin-desktop text-center">
          <MotionDiv>
            <span className="text-caption text-secondary font-medium tracking-widest uppercase">
              {w.principlesEyebrow}
            </span>
            <h3 className="text-headline-lg text-on-surface mt-space-sm tracking-tight font-semibold">
              {w.principlesTitle}
            </h3>
          </MotionDiv>
          <MotionStagger className="mt-16 grid grid-cols-1 gap-8 text-left md:grid-cols-3">
            {w.principles.map((item) => (
              <MotionItem
                key={item.id}
                className="bg-surface rounded-lg border border-outline-variant/15 p-6 shadow-sm"
              >
                <span className="text-headline-md text-primary-container font-semibold">
                  {item.id}
                </span>
                <h4 className="text-label-md text-on-surface mt-2 font-semibold">
                  {item.title}
                </h4>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {item.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-4xl px-margin-desktop py-24 text-center md:py-32">
        <MotionDiv>
          <div className="bg-secondary-container text-on-secondary-fixed mb-space-lg inline-flex h-10 w-10 items-center justify-center rounded-full">
            <Quote className="size-5" strokeWidth={1.5} />
          </div>
          <blockquote className="text-headline-lg text-on-surface mx-auto max-w-3xl leading-snug font-normal tracking-tight italic">
            “{t.portfolio.testimonial.quote}”
          </blockquote>
          <div className="mt-8 flex flex-col items-center justify-center">
            <div className="bg-primary-container/20 mb-4 h-1 w-12 rounded-full" />
            <cite className="text-label-md text-on-surface not-italic font-semibold">
              {t.portfolio.testimonial.name}
            </cite>
            <span className="text-caption text-on-surface-variant mt-0.5">
              {t.portfolio.testimonial.role}
            </span>
          </div>
        </MotionDiv>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop pb-24">
        <MotionDiv className="bg-primary-container text-on-primary flex w-full flex-col items-start justify-between gap-space-lg rounded-2xl p-8 md:flex-row md:items-center md:p-16">
          <div className="max-w-xl">
            <span className="text-caption font-medium tracking-widest uppercase opacity-80">
              {t.company.availability}
            </span>
            <h3 className="text-headline-lg mt-2 tracking-tight font-semibold">
              {w.ctaTitle}
            </h3>
            <p className="mt-space-sm text-base leading-relaxed opacity-90">
              {w.ctaBody}
            </p>
          </div>
          <div className="flex w-full flex-col items-center gap-space-md sm:flex-row md:w-auto">
            <Link
              href="/contact"
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-[#1e3a8a] transition-opacity hover:opacity-95 sm:w-auto"
            >
              {w.ctaPrimary}
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              {t.nav.about}
            </Link>
          </div>
        </MotionDiv>
      </MotionSection>
    </div>
  );
}
