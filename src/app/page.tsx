"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Quote,
} from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { FluentIcon, IconShowcase } from "@/components/fluent-icon";
import { ConnoisseurStackInteractor } from "@/components/ui/connoisseur-stack-interactor";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  MotionDiv,
  MotionItem,
  MotionStagger,
} from "@/components/motion";
import { SectionHeading, SectionShell } from "@/components/section-shell";
import { TrustSpinRing } from "@/components/trust-spin-ring";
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
  {
    tint: "from-indigo-400/25 via-sky-200/40 to-white dark:via-indigo-900/30",
    ring: "ring-indigo-300/40",
  },
  {
    tint: "from-sky-400/25 via-cyan-200/40 to-white dark:via-sky-900/30",
    ring: "ring-sky-300/40",
  },
  {
    tint: "from-amber-400/30 via-orange-200/40 to-white dark:via-amber-900/25",
    ring: "ring-amber-300/40",
  },
  {
    tint: "from-rose-400/25 via-pink-200/40 to-white dark:via-rose-900/25",
    ring: "ring-rose-300/40",
  },
] as const;

const processAccents = [
  "bg-sky-100/80 dark:bg-sky-900/30",
  "bg-violet-100/80 dark:bg-violet-900/30",
  "bg-amber-100/80 dark:bg-amber-900/30",
  "bg-emerald-100/80 dark:bg-emerald-900/30",
] as const;

const stackAccents = [
  "bg-sky-50 text-sky-800 ring-sky-200 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-800",
  "bg-violet-50 text-violet-800 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-200 dark:ring-violet-800",
  "bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-800",
  "bg-emerald-50 text-emerald-900 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-100 dark:ring-emerald-800",
  "bg-rose-50 text-rose-900 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-100 dark:ring-rose-800",
  "bg-indigo-50 text-indigo-900 ring-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-100 dark:ring-indigo-800",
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

      {/* Trust — spin ring stats */}
      <SectionShell band="plain" className="border-b border-outline-variant/20">
        <TrustSpinRing />
      </SectionShell>

      {/* Clients + industries */}
      <SectionShell band="soft" className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.trustClientsEyebrow}
            title={t.home.trustClientsTitle}
          />
          <MotionStagger className="flex flex-wrap items-center gap-3 md:gap-4">
            {t.clientLogos.map((name, i) => (
              <MotionItem
                key={name}
                className={`text-label-md rounded-full px-4 py-2 font-medium ring-1 ${stackAccents[i % stackAccents.length]}`}
              >
                {name}
              </MotionItem>
            ))}
          </MotionStagger>
          <MotionDiv className="mt-8 flex flex-wrap gap-2">
            {t.industries.map((industry, i) => (
              <span
                key={industry}
                className={`text-caption rounded-full px-3 py-1.5 font-medium ring-1 ${stackAccents[(i + 2) % stackAccents.length]}`}
              >
                {industry}
              </span>
            ))}
          </MotionDiv>
        </div>
      </SectionShell>

      {/* Services — content-first colorful cards */}
      <SectionShell id="services" band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.servicesEyebrow}
            title={t.home.servicesTitle}
            body={t.home.servicesBody}
          />

          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.serviceOfferings.map((service, i) => {
              const icon = serviceIcons[i] ?? "fluent-color:apps-48";
              const accent = serviceAccents[i] ?? serviceAccents[0]!;
              return (
                <MotionItem
                  key={service.id}
                  className={`group card-glow relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br p-7 ring-1 md:p-8 ${accent.tint} ${accent.ring}`}
                >
                  <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-white/70 shadow-sm ring-1 ring-white/80 backdrop-blur-sm dark:bg-white/10 dark:ring-white/15">
                    <FluentIcon name={icon} size={40} />
                  </div>
                  <h3 className="text-headline-md text-on-surface transition-colors group-hover:text-primary-container">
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
                        <FluentIcon
                          name="fluent-color:checkmark-circle-16"
                          size={16}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="text-label-md text-primary-container mt-6 inline-flex items-center gap-1.5 font-semibold transition-all group-hover:gap-2.5"
                  >
                    {t.home.exploreService}
                    <ArrowRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* Crafts */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <MotionDiv className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.home.craftsEyebrow}
              title={t.home.craftsTitle}
              className="mb-0"
            />
            <p className="text-body-md text-on-surface-variant max-w-md md:pb-2">
              {t.home.craftsBody}
            </p>
          </MotionDiv>
          <MotionDiv variant="scaleIn">
            <ConnoisseurStackInteractor items={craftMenuItems} />
          </MotionDiv>
        </div>
      </SectionShell>

      {/* Process timeline */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.processEyebrow}
            title={t.home.processTitle}
          />

          <MotionStagger className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-16 right-8 left-8 hidden h-0.5 bg-gradient-to-r from-sky-300 via-violet-300 to-emerald-300 lg:block" />
            {t.processSteps.map((step, i) => (
              <MotionItem
                key={step.step}
                className={`card-glow relative flex h-full flex-col rounded-3xl p-6 ring-1 ring-white/60 dark:ring-white/10 ${processAccents[i]}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <FluentIcon
                    name={processIcons[i] ?? "fluent-color:apps-48"}
                    size={40}
                  />
                  <span className="text-caption rounded-full bg-white/70 px-2.5 py-1 font-semibold text-primary-container dark:bg-black/20">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-headline-md text-on-surface">{step.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {step.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.engagementModels.map((model, i) => (
              <MotionItem
                key={model.title}
                className="card-glow rounded-3xl bg-surface-container-lowest/90 px-6 py-6 ring-1 ring-outline-variant/20 backdrop-blur-sm"
              >
                <FluentIcon
                  name={engagementIcons[i] ?? "fluent-color:calendar-16"}
                  size={34}
                  className="mb-3"
                />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-label-md text-on-surface font-semibold">
                    {model.title}
                  </h3>
                  <span className="text-caption shrink-0 rounded-full bg-primary-container/10 px-2.5 py-1 text-primary-container">
                    {model.duration}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {model.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* Stack */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.stackEyebrow}
            title={t.home.stackTitle}
            body={t.home.stackBody}
          />
          <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.techStack.map((group, i) => (
              <MotionItem
                key={group.group}
                className={`card-glow rounded-3xl p-6 ring-1 ${stackAccents[i % stackAccents.length]}`}
              >
                <p className="text-caption font-semibold tracking-wider uppercase opacity-80">
                  {group.group}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-label-sm rounded-full bg-white/70 px-3 py-1 dark:bg-black/20"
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

      {/* Why us */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.whyEyebrow}
            title={t.home.whyTitle}
          />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.whyUs.map((item, i) => (
              <MotionItem
                key={item.title}
                className="card-glow flex gap-5 rounded-3xl bg-surface-container-lowest/90 p-7 ring-1 ring-rose-200/50 backdrop-blur-sm dark:ring-rose-900/40"
              >
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/80 via-violet-100 to-sky-100 shadow-sm dark:from-rose-900/40 dark:via-violet-900/30 dark:to-sky-900/30">
                  <FluentIcon
                    name={whyUsIcons[i] ?? "fluent-color:star-48"}
                    size={36}
                  />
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

      {/* Work */}
      <SectionShell id="work" band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-margin-desktop">
          <MotionDiv className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.home.workEyebrow}
              title={t.home.workTitle}
              className="mb-0"
            />
            <Link
              href="/work"
              className="text-label-md group inline-flex items-center gap-2 rounded-full bg-primary-container px-5 py-2.5 font-medium text-white shadow-md shadow-primary-container/25 transition-transform hover:scale-[1.03]"
            >
              {t.home.workArchive}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </MotionDiv>

          <MotionStagger className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredProjects.map((project) => {
              const visual = projectIcons[project.id as ProjectId] ?? {
                icon: "fluent-color:apps-48",
                tint: "indigo" as const,
              };
              return (
                <MotionItem
                  key={project.id}
                  className="group card-glow flex flex-col overflow-hidden rounded-3xl bg-surface-container-lowest ring-1 ring-outline-variant/15"
                >
                  <div className="relative w-full overflow-hidden">
                    <IconShowcase
                      icon={visual.icon}
                      tint={visual.tint}
                      size={108}
                      className="aspect-[16/10] rounded-none"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-caption rounded-full bg-white/95 px-3 py-1 text-on-surface shadow-sm backdrop-blur-md ring-1 ring-white/60 dark:bg-black/50 dark:text-white">
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="text-caption text-on-surface-variant mb-2 flex justify-between">
                        <span>{project.index}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-headline-md text-on-surface transition-colors group-hover:text-primary-container">
                        {project.title}
                      </h3>
                      <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-label-sm text-on-surface-variant">
                        {project.meta}
                      </span>
                      <ArrowUpRight
                        className="text-on-surface-variant size-5 transition-all group-hover:translate-x-0.5 group-hover:text-primary-container"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </SectionShell>

      {/* Testimonial */}
      <SectionShell band="plain" className="py-24 md:py-28">
        <MotionDiv
          variant="blurIn"
          className="card-glow mx-auto max-w-3xl rounded-3xl bg-surface-container-lowest/85 px-margin-desktop py-14 text-center ring-1 ring-violet-200/50 backdrop-blur-sm dark:ring-violet-900/40"
        >
          <FluentIcon
            name="fluent-color:person-feedback-48"
            size={48}
            className="mx-auto mb-6"
          />
          <Quote className="mx-auto mb-4 size-8 text-violet-400/50" strokeWidth={1.25} />
          <blockquote className="text-headline-lg text-on-surface leading-relaxed tracking-tight">
            “{t.portfolio.testimonial.quote}”
          </blockquote>
          <div className="mt-8">
            <p className="text-label-md text-on-surface font-semibold">
              {t.portfolio.testimonial.name}
            </p>
            <p className="text-caption text-on-surface-variant mt-1">
              {t.portfolio.testimonial.role}
            </p>
          </div>
        </MotionDiv>
      </SectionShell>

      {/* FAQ */}
      <SectionShell band="soft" className="py-24 md:py-28">
        <div className="mx-auto max-w-3xl px-margin-desktop">
          <SectionHeading
            eyebrow={t.home.faqEyebrow}
            title={t.home.faqTitle}
            align="center"
          />
          <MotionDiv variant="slideLeft">
            <FaqAccordion />
          </MotionDiv>
        </div>
      </SectionShell>

      {/* CTA */}
      <SectionShell id="contact" band="plain" className="py-24 md:pb-28">
        <div className="mx-auto max-w-5xl px-margin-desktop">
          <MotionDiv
            variant="scaleIn"
            className="relative flex flex-col items-start justify-between gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-indigo-600 to-violet-600 p-10 text-white shadow-xl shadow-indigo-500/30 md:flex-row md:items-center md:p-14"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 opacity-40">
              <FluentIcon name="fluent-color:send-48" size={140} />
            </div>
            <div className="relative z-10 max-w-xl">
              <p className="text-caption mb-3 font-semibold tracking-widest uppercase opacity-85">
                {t.company.availability}
              </p>
              <h2 className="text-headline-lg tracking-tight">{t.home.ctaTitle}</h2>
              <p className="mt-3 text-base leading-relaxed opacity-90">
                {t.home.ctaBody}
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-sm opacity-90">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" strokeWidth={1.75} />
                  {t.company.responseTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" strokeWidth={1.75} />
                  {t.company.locations.join(" & ")} · {t.home.remoteFirst}
                </span>
              </div>
            </div>
            <div className="relative z-10 flex w-full shrink-0 flex-col gap-3 sm:flex-row md:w-auto md:flex-col">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-indigo-700 shadow-lg transition-transform hover:scale-[1.03]"
              >
                {t.home.ctaPrimary}
                <Mail className="size-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/service"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {t.home.ctaSecondary}
              </Link>
            </div>
          </MotionDiv>
        </div>
      </SectionShell>
    </div>
  );
}
