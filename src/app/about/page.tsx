"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FluentIcon } from "@/components/fluent-icon";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { useMessages } from "@/content/i18n";
import { whyUsIcons } from "@/content/icons";

export default function AboutPage() {
  const t = useMessages();
  const a = t.aboutPage;

  return (
    <div className="flex w-full flex-col">
      <MotionSection className="relative mx-auto w-full max-w-7xl overflow-hidden px-margin-desktop pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="from-primary-fixed/20 pointer-events-none absolute -top-24 left-1/2 h-[280px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-b to-transparent blur-3xl" />
        <MotionDiv className="relative max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-space-xs">
            <span className="bg-primary-container h-1.5 w-1.5 rounded-full" />
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {a.eyebrow}
            </span>
          </div>
          <h1 className="text-display-lg text-on-surface tracking-tight">
            {t.company.tagline}
          </h1>
          <p className="text-body-lg text-on-surface-variant mt-6 max-w-2xl leading-relaxed font-light">
            {t.company.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/work"
              className="bg-primary-container text-on-primary text-label-md hover:bg-primary inline-flex h-12 items-center gap-2 rounded-full px-6 shadow-sm transition-colors"
            >
              {a.seeWork}
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="/contact"
              className="bg-surface-container-lowest text-on-surface text-label-md hover:bg-surface-container inline-flex h-12 items-center rounded-full px-6 shadow-sm transition-colors"
            >
              {a.startConversation}
            </Link>
          </div>
        </MotionDiv>

        <MotionStagger
          delay={0.15}
          className="relative mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
        >
          {t.trustStats.map((stat) => (
            <MotionItem
              key={stat.label}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 p-5 shadow-sm md:p-6"
            >
              <p className="text-headline-lg text-primary-container">{stat.value}</p>
              <p className="text-caption text-on-surface-variant mt-1">{stat.label}</p>
            </MotionItem>
          ))}
        </MotionStagger>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-margin-desktop lg:grid-cols-12">
          <MotionDiv className="lg:col-span-5">
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {a.storyEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface mt-3 tracking-tight">
              {a.storyTitle}
            </h2>
          </MotionDiv>
          <MotionDiv
            delay={0.1}
            className="text-body-lg text-on-surface-variant space-y-5 leading-relaxed lg:col-span-7"
          >
            <p>{a.storyP1}</p>
            <p>{a.storyP2}</p>
            <p>{a.storyP3}</p>
          </MotionDiv>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-24 md:py-28">
        <MotionDiv className="mb-14 max-w-2xl">
          <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
            {a.whyEyebrow}
          </span>
          <h2 className="text-headline-lg text-on-surface mt-3 tracking-tight">
            {a.whyTitle}
          </h2>
          <p className="text-body-lg text-on-surface-variant mt-4 leading-relaxed">
            {a.whyBody}
          </p>
        </MotionDiv>
        <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.whyUs.map((value, i) => (
            <MotionItem
              key={value.title}
              className="bg-surface-container-lowest flex gap-5 rounded-2xl border border-outline-variant/15 p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary-container/80 to-surface-container-low ring-1 ring-outline-variant/20">
                <FluentIcon
                  name={whyUsIcons[i] ?? "fluent-color:star-48"}
                  size={34}
                />
              </div>
              <div>
                <h3 className="text-headline-md text-on-surface">{value.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {value.body}
                </p>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-10 max-w-2xl">
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {a.industriesEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface mt-3 tracking-tight">
              {a.industriesTitle}
            </h2>
          </MotionDiv>
          <MotionStagger className="flex flex-wrap gap-3">
            {t.industries.map((industry) => (
              <MotionItem
                key={industry}
                className="text-label-md text-on-surface bg-surface-container-lowest rounded-full border border-outline-variant/20 px-4 py-2 shadow-sm"
              >
                {industry}
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-24">
        <MotionDiv className="mb-14 max-w-2xl">
          <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
            {a.timelineEyebrow}
          </span>
          <h2 className="text-headline-lg text-on-surface mt-3 tracking-tight">
            {a.timelineTitle}
          </h2>
        </MotionDiv>
        <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {a.timeline.map((item) => (
            <MotionItem
              key={item.year}
              className="bg-surface-container-lowest flex h-full flex-col rounded-xl border border-outline-variant/15 p-6 shadow-sm"
            >
              <span className="text-caption text-primary-container font-semibold tracking-wider">
                {item.year}
              </span>
              <h3 className="text-headline-md text-on-surface mt-3">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {item.body}
              </p>
            </MotionItem>
          ))}
        </MotionStagger>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-14 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2">
              <FluentIcon name="fluent-color:location-ripple-24" size={22} />
              <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
                {a.fitEyebrow}
              </span>
            </div>
            <h2 className="text-headline-lg text-on-surface tracking-tight">
              {a.fitTitle}
            </h2>
            <p className="text-body-lg text-on-surface-variant mt-4 leading-relaxed">
              {a.fitBody}
            </p>
          </MotionDiv>

          <MotionStagger className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MotionItem className="bg-surface-container-lowest rounded-2xl border border-outline-variant/15 p-8 shadow-sm">
              <h3 className="text-headline-md text-on-surface flex items-center gap-2">
                <FluentIcon name="fluent-color:star-24" size={24} />
                {a.fitYesTitle}
              </h3>
              <ul className="mt-6 space-y-3">
                {a.fitYes.map((item) => (
                  <li
                    key={item}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="bg-primary-container mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </MotionItem>
            <MotionItem className="bg-surface rounded-2xl border border-outline-variant/20 p-8">
              <h3 className="text-headline-md text-on-surface">{a.fitNoTitle}</h3>
              <ul className="mt-6 space-y-3">
                {a.fitNo.map((item) => (
                  <li
                    key={item}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="bg-outline mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </MotionItem>
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-20 pb-24">
        <MotionDiv className="bg-primary-container text-on-primary flex flex-col items-start justify-between gap-8 rounded-2xl p-10 md:flex-row md:items-center md:p-14">
          <div className="max-w-xl">
            <span className="text-label-sm mb-2 block font-semibold tracking-widest uppercase opacity-80">
              {t.company.availability}
            </span>
            <h2 className="text-headline-lg tracking-tight">{a.ctaTitle}</h2>
            <p className="mt-3 text-base leading-relaxed opacity-90">
              {a.ctaBody} {t.company.responseTime}.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row md:w-auto">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-[#1e3a8a] transition-opacity hover:opacity-95"
            >
              {a.ctaPrimary}
            </Link>
            <Link
              href="/service"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-8 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {a.ctaSecondary}
            </Link>
          </div>
        </MotionDiv>
      </MotionSection>
    </div>
  );
}
