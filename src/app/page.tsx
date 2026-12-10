"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { FluentIcon, IconShowcase } from "@/components/fluent-icon";
import { ConnoisseurStackInteractor } from "@/components/ui/connoisseur-stack-interactor";
import { LogoMarquee } from "@/components/ui/logo-marquee";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  MotionDiv,
  MotionItem,
  MotionStagger,
} from "@/components/motion";
import { SectionHeading, SectionShell } from "@/components/section-shell";
import { TrustSpinRing } from "@/components/trust-spin-ring";
import { ButtonLink, CtaBanner, cardClass } from "@/components/ui-kit";
import { useMessages } from "@/content/i18n";
import {
  engagementIcons,
  processIcons,
  projectIcons,
  serviceIcons,
  whyUsIcons,
  type ProjectId,
} from "@/content/icons";
import { craftImages } from "@/content/i18n/shared-media";

const featuredIds = [
  "kinfolk-roast",
  "solace-journal",
  "botanica-guides",
  "aura-living",
] as const;

const serviceAccents = [
  "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300",
  "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
] as const;

export default function Home() {
  const t = useMessages();
  const featuredProjects = t.portfolio.projects.filter((p) =>
    featuredIds.includes(p.id as (typeof featuredIds)[number]),
  );
  const craftImageList = [
    craftImages.digital,
    craftImages.identity,
    craftImages.illustration,
  ] as const;

  const craftMenuItems = t.portfolio.craftDisciplines.map(
    ({ num, name, clipId, image }, i) => ({
      num,
      name,
      clipId,
      image: image || craftImageList[i]!,
    }),
  );

  return (
    <div className="flex w-full flex-col">
      <HomeHero />

      {/* 1. Proof in numbers */}
      <SectionShell id="trust" band="plain">
        <TrustSpinRing />
      </SectionShell>

      {/* 2. Who trusts us */}
      <SectionShell band="soft" className="border-y border-outline-variant/30 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <p className="text-caption text-on-surface-variant mb-6 text-center font-semibold tracking-widest uppercase">
            {t.home.trustClientsEyebrow} · {t.home.trustClientsTitle}
          </p>
        </div>
        <LogoMarquee items={t.clientLogos} />
        <LogoMarquee
          items={t.industries}
          reverse
          duration={40}
          className="mt-4"
          renderItem={(item) => (
            <span className="text-on-surface-variant inline-flex h-10 items-center rounded-full bg-primary-container/5 px-4 text-sm whitespace-nowrap ring-1 ring-primary-container/15">
              {item}
            </span>
          )}
        />
      </SectionShell>

      {/* 3. What we do */}
      <SectionShell id="services" band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.servicesEyebrow}
            title={t.home.servicesTitle}
            body={t.home.servicesBody}
          />

          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.serviceOfferings.map((service, i) => (
              <MotionItem
                key={service.id}
                className={`group relative flex flex-col p-7 md:p-8 ${cardClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${serviceAccents[i % serviceAccents.length]}`}
                  >
                    <FluentIcon
                      name={serviceIcons[i] ?? "fluent-color:apps-48"}
                      size={34}
                    />
                  </div>
                  <span className="text-caption text-on-surface-variant font-semibold tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface mt-5 transition-colors group-hover:text-primary-container dark:group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {service.summary}
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {service.outcomes.map((item) => (
                    <li
                      key={item}
                      className="text-caption text-on-surface-variant flex items-center gap-2"
                    >
                      <FluentIcon name="fluent-color:checkmark-circle-16" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="text-label-md text-primary-container dark:text-primary mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold transition-all group-hover:gap-2.5"
                >
                  {t.home.exploreService}
                  <ArrowRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* 4. Proof in work */}
      <SectionShell id="work" band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.home.workEyebrow}
              title={t.home.workTitle}
              className="mb-0 md:mb-0"
            />
            <ButtonLink href="/work" variant="secondary" arrow className="shrink-0">
              {t.home.workArchive}
            </ButtonLink>
          </div>

          <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => {
              const visual = projectIcons[project.id as ProjectId] ?? {
                icon: "fluent-color:apps-48",
                tint: "indigo" as const,
              };
              return (
                <MotionItem
                  key={project.id}
                  className={`group flex flex-col overflow-hidden ${cardClass}`}
                >
                  <Link href="/work" className="flex h-full flex-col">
                    <div className="relative w-full overflow-hidden">
                      <IconShowcase
                        icon={visual.icon}
                        tint={visual.tint}
                        size={104}
                        className="aspect-[16/10] rounded-none"
                      />
                      <span className="text-caption text-on-surface absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 font-medium shadow-sm dark:bg-black/60 dark:text-white">
                        {project.tag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <div className="text-caption text-on-surface-variant mb-2 flex justify-between">
                        <span>{project.index}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-headline-md text-on-surface transition-colors group-hover:text-primary-container dark:group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-5">
                        <span className="text-label-sm text-on-surface-variant">
                          {project.meta}
                        </span>
                        <span className="bg-surface-container text-on-surface-variant flex size-9 items-center justify-center rounded-full transition-all group-hover:bg-primary-container group-hover:text-white">
                          <ArrowUpRight className="size-4" strokeWidth={1.75} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* 5. Crafts */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.home.craftsEyebrow}
              title={t.home.craftsTitle}
              className="mb-0 md:mb-0"
            />
            <p className="text-body-md text-on-surface-variant max-w-md md:pb-2">
              {t.home.craftsBody}
            </p>
          </div>
          <MotionDiv variant="scaleIn">
            <ConnoisseurStackInteractor items={craftMenuItems} />
          </MotionDiv>
        </div>
      </SectionShell>

      {/* 6. How we work */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.processEyebrow}
            title={t.home.processTitle}
          />

          <MotionStagger className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-[3.25rem] right-10 left-10 hidden h-px bg-gradient-to-r from-transparent via-primary-container/40 to-transparent lg:block" />
            {t.processSteps.map((step, i) => (
              <MotionItem
                key={step.step}
                className={`relative flex h-full flex-col p-6 ${cardClass}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="bg-primary-container flex size-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-md shadow-primary-container/25">
                    {i + 1}
                  </span>
                  <FluentIcon
                    name={processIcons[i] ?? "fluent-color:apps-48"}
                    size={32}
                  />
                </div>
                <h3 className="text-headline-md text-on-surface">{step.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {step.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>

          <MotionStagger className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.engagementModels.map((model, i) => (
              <MotionItem
                key={model.title}
                className="bg-primary-container/5 rounded-3xl p-6 ring-1 ring-primary-container/15"
              >
                <div className="flex items-center justify-between gap-3">
                  <FluentIcon
                    name={engagementIcons[i] ?? "fluent-color:calendar-16"}
                    size={30}
                  />
                  <span className="text-caption text-primary-container dark:text-primary shrink-0 rounded-full bg-primary-container/10 px-2.5 py-1 font-semibold">
                    {model.duration}
                  </span>
                </div>
                <h3 className="text-label-md text-on-surface mt-4 font-semibold">
                  {model.title}
                </h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {model.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* 7. Why us */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading eyebrow={t.home.whyEyebrow} title={t.home.whyTitle} />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.whyUs.map((item, i) => (
              <MotionItem key={item.title} className={`flex gap-5 p-7 ${cardClass}`}>
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-container/10">
                  <FluentIcon name={whyUsIcons[i] ?? "fluent-color:star-48"} size={32} />
                </div>
                <div>
                  <h3 className="text-headline-md text-on-surface">{item.title}</h3>
                  <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* 8. Stack */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.stackEyebrow}
            title={t.home.stackTitle}
            body={t.home.stackBody}
          />
          <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.techStack.map((group) => (
              <MotionItem key={group.group} className={`p-6 ${cardClass}`}>
                <p className="text-caption text-primary-container dark:text-primary font-semibold tracking-wider uppercase">
                  {group.group}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-label-sm text-on-surface bg-surface-container-low rounded-full px-3 py-1 ring-1 ring-outline-variant/30"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* 9. Testimonial */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-4xl px-margin-desktop">
          <MotionDiv
            variant="blurIn"
            className={`relative overflow-hidden px-8 py-14 text-center md:px-14 ${cardClass}`}
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full bg-primary-container/10 blur-3xl" />
            <Quote className="text-primary-container/40 mx-auto mb-6 size-10" strokeWidth={1.25} />
            <blockquote className="text-on-surface text-xl leading-relaxed font-medium tracking-tight text-balance md:text-2xl">
              “{t.portfolio.testimonial.quote}”
            </blockquote>
            <div className="mt-8 flex flex-col items-center">
              <div className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-[var(--brand-green)] to-[var(--brand-red)]" />
              <p className="text-label-md text-on-surface font-semibold">
                {t.portfolio.testimonial.name}
              </p>
              <p className="text-caption text-on-surface-variant mt-1">
                {t.portfolio.testimonial.role}
              </p>
            </div>
          </MotionDiv>
        </div>
      </SectionShell>

      {/* 10. FAQ */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-3xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.faqEyebrow}
            title={t.home.faqTitle}
            align="center"
          />
          <FaqAccordion />
        </div>
      </SectionShell>

      {/* 11. Convert */}
      <SectionShell id="contact" band="plain" className="py-24 md:py-28">
        <CtaBanner
          eyebrow={t.company.availability}
          title={t.home.ctaTitle}
          body={t.home.ctaBody}
          primary={{ href: "/contact", label: t.home.ctaPrimary }}
          secondary={{ href: "/service", label: t.home.ctaSecondary }}
          responseTime={t.company.responseTime}
          location={`${t.company.locations.join(" & ")} · ${t.home.remoteFirst}`}
        />
      </SectionShell>
    </div>
  );
}
