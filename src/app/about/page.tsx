"use client";

import { Check, X } from "lucide-react";
import { FluentIcon } from "@/components/fluent-icon";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { SectionHeading } from "@/components/section-shell";
import {
  ButtonLink,
  CtaBanner,
  PageHero,
  cardClass,
} from "@/components/ui-kit";
import { useMessages } from "@/content/i18n";
import { whyUsIcons } from "@/content/icons";

export default function AboutPage() {
  const t = useMessages();
  const a = t.aboutPage;

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow={a.eyebrow}
        title={t.company.tagline}
        body={t.company.description}
        actions={
          <>
            <ButtonLink href="/work" arrow>
              {a.seeWork}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {a.startConversation}
            </ButtonLink>
          </>
        }
      >
        <MotionStagger
          delay={0.15}
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {t.trustStats.map((stat) => (
            <MotionItem key={stat.label} className={`p-5 md:p-6 ${cardClass}`}>
              <p className="text-primary-container dark:text-primary text-3xl font-bold tabular-nums">
                {stat.value}
                {stat.unit ? (
                  <span className="ml-0.5 text-lg font-semibold">{stat.unit}</span>
                ) : null}
              </p>
              <p className="text-caption text-on-surface-variant mt-1">{stat.label}</p>
            </MotionItem>
          ))}
        </MotionStagger>
      </PageHero>

      <MotionSection className="w-full py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-margin-desktop lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow={a.storyEyebrow}
              title={a.storyTitle}
              className="mb-0 md:mb-0"
            />
          </div>
          <MotionDiv
            delay={0.1}
            className="text-body-lg text-on-surface-variant space-y-5 border-l-2 border-primary-container/30 pl-6 leading-relaxed lg:col-span-7"
          >
            <p>{a.storyP1}</p>
            <p>{a.storyP2}</p>
            <p>{a.storyP3}</p>
          </MotionDiv>
        </div>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <SectionHeading eyebrow={a.whyEyebrow} title={a.whyTitle} body={a.whyBody} />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.whyUs.map((value, i) => (
              <MotionItem key={value.title} className={`flex gap-5 p-7 ${cardClass}`}>
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-container/10">
                  <FluentIcon name={whyUsIcons[i] ?? "fluent-color:star-48"} size={32} />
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
        </div>
      </MotionSection>

      <MotionSection className="w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <SectionHeading eyebrow={a.timelineEyebrow} title={a.timelineTitle} />
          <MotionStagger className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-7 right-8 left-8 hidden h-px bg-gradient-to-r from-[var(--brand-green)]/50 via-primary-container/30 to-[var(--brand-red)]/40 lg:block" />
            {a.timeline.map((item) => (
              <MotionItem key={item.year} className={`relative flex h-full flex-col p-6 ${cardClass}`}>
                <span className="bg-primary-container w-fit rounded-full px-3 py-1 text-xs font-bold tracking-wider text-white">
                  {item.year}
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

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <SectionHeading eyebrow={a.industriesEyebrow} title={a.industriesTitle} />
          <MotionStagger className="flex flex-wrap gap-3">
            {t.industries.map((industry) => (
              <MotionItem
                key={industry}
                className="text-label-md text-on-surface bg-surface-container-lowest rounded-full px-4 py-2 ring-1 ring-outline-variant/40 dark:ring-white/10"
              >
                {industry}
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <SectionHeading eyebrow={a.fitEyebrow} title={a.fitTitle} body={a.fitBody} />
          <MotionStagger className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <MotionItem className="rounded-3xl bg-primary-container/5 p-8 ring-1 ring-primary-container/25">
              <h3 className="text-headline-md text-on-surface">{a.fitYesTitle}</h3>
              <ul className="mt-6 space-y-3">
                {a.fitYes.map((item) => (
                  <li
                    key={item}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="bg-primary-container mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </MotionItem>
            <MotionItem className={`p-8 ${cardClass}`}>
              <h3 className="text-headline-md text-on-surface">{a.fitNoTitle}</h3>
              <ul className="mt-6 space-y-3">
                {a.fitNo.map((item) => (
                  <li
                    key={item}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300">
                      <X className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </MotionItem>
          </MotionStagger>
        </div>
      </MotionSection>

      <section className="w-full pb-24">
        <CtaBanner
          eyebrow={t.company.availability}
          title={a.ctaTitle}
          body={a.ctaBody}
          primary={{ href: "/contact", label: a.ctaPrimary }}
          secondary={{ href: "/service", label: a.ctaSecondary }}
          responseTime={t.company.responseTime}
        />
      </section>
    </div>
  );
}
