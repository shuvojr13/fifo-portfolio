"use client";

import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import { FluentIcon, IconShowcase } from "@/components/fluent-icon";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { useMessages } from "@/content/i18n";
import {
  craftIcons,
  engagementIcons,
  processIcons,
  serviceIcons,
} from "@/content/icons";
import { usePreferences } from "@/lib/preferences";

const practiceMeta = [
  {
    footer: "cadence" as const,
    reverse: false,
    tint: "indigo" as const,
    extraItemsEn: [
      "Next.js & Modern Frameworks",
      "Design Systems & Tokens",
      "Fluid Kinetic Micro-interactions",
    ],
    extraItemsBn: [
      "Next.js ও আধুনিক ফ্রেমওয়ার্ক",
      "ডিজাইন সিস্টেম ও টোকেন",
      "ফ্লুইড কাইনেটিক মাইক্রো-ইন্টারঅ্যাকশন",
    ],
  },
  {
    footer: "formats" as const,
    reverse: true,
    tint: "amber" as const,
    extraItemsEn: [
      "Physical Packaging & Unboxing",
      "Printed Ephemera & Collateral",
      "Comprehensive Brand Books",
    ],
    extraItemsBn: [
      "ফিজিক্যাল প্যাকেজিং ও আনবক্সিং",
      "প্রিন্টেড এফেমেরা ও কোল্যাটারাল",
      "সম্পূর্ণ ব্র্যান্ড বুক",
    ],
  },
  {
    footer: "medium" as const,
    reverse: false,
    tint: "rose" as const,
    extraItemsEn: [
      "Storyboards & Motion Frames",
      "Dustjackets & Publication Covers",
      "Interactive SVG Assets",
    ],
    extraItemsBn: [
      "স্টোরিবোর্ড ও মোশন ফ্রেম",
      "ডাস্টজ্যাকেট ও পাবলিকেশন কভার",
      "ইন্টারঅ্যাকটিভ SVG অ্যাসেট",
    ],
  },
] as const;

export default function ServicePage() {
  const t = useMessages();
  const { locale } = usePreferences();
  const s = t.servicePage;
  const isBn = locale === "bn";

  const practices = t.portfolio.craftDisciplines.map((craft, i) => {
    const meta = practiceMeta[i]!;
    return {
      badge: `${craft.num} / ${craft.name}`,
      title: craft.title,
      description: craft.description,
      items: [
        ...craft.items,
        ...(isBn ? meta.extraItemsBn : meta.extraItemsEn),
      ],
      footer: meta.footer,
      icon: craftIcons[i]?.icon ?? "fluent-color:apps-48",
      tint: meta.tint,
      reverse: meta.reverse,
    };
  });

  return (
    <div className="flex w-full flex-col">
      <MotionSection className="relative mx-auto w-full max-w-7xl px-margin-desktop pt-12 pb-20 md:py-28">
        <MotionDiv className="flex max-w-3xl flex-col">
          <div className="mb-6 inline-flex items-center gap-space-xs">
            <span className="bg-primary-container h-1.5 w-1.5 rounded-full" />
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {s.eyebrow}
            </span>
          </div>
          <h1 className="text-display-lg text-on-surface mb-6 tracking-tight">
            {s.title}
          </h1>
          <p className="text-body-lg text-on-surface-variant leading-relaxed font-light">
            {t.company.description} {s.body}
          </p>
        </MotionDiv>

        <MotionStagger
          delay={0.1}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {t.serviceOfferings.map((service, i) => {
            const icon = serviceIcons[i] ?? "fluent-color:apps-48";
            return (
              <MotionItem
                key={service.id}
                className="bg-surface-container-lowest group flex flex-col rounded-2xl border border-outline-variant/15 p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary-container/80 to-surface-container-low ring-1 ring-outline-variant/20">
                  <FluentIcon name={icon} size={36} />
                </div>
                <h2 className="text-headline-md text-on-surface">{service.title}</h2>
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
              </MotionItem>
            );
          })}
        </MotionStagger>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-12 max-w-2xl">
            <span className="text-label-sm text-secondary mb-3 block font-medium tracking-widest uppercase">
              {s.engagementEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface tracking-tight">
              {s.engagementTitle}
            </h2>
            <p className="text-body-lg text-on-surface-variant mt-4 leading-relaxed">
              {s.engagementBody}
            </p>
          </MotionDiv>
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.engagementModels.map((model, i) => (
              <MotionItem
                key={model.title}
                className="bg-surface-container-lowest flex h-full flex-col rounded-2xl border border-outline-variant/15 p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <FluentIcon
                  name={engagementIcons[i] ?? "fluent-color:calendar-16"}
                  size={36}
                  className="mb-4"
                />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-headline-md text-on-surface">{model.title}</h3>
                  <span className="text-caption text-primary-container shrink-0 font-semibold">
                    {model.duration}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant mt-3 leading-relaxed">
                  {model.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <section className="mx-auto w-full max-w-7xl space-y-28 px-margin-desktop py-24 md:py-28">
        <MotionDiv className="max-w-2xl">
          <span className="text-label-sm text-secondary mb-3 block font-medium tracking-widest uppercase">
            {s.disciplinesEyebrow}
          </span>
          <h2 className="text-headline-lg text-on-surface tracking-tight">
            {s.disciplinesTitle}
          </h2>
        </MotionDiv>
        {practices.map((practice) => (
          <MotionDiv
            key={practice.badge}
            className="grid grid-cols-1 items-center gap-gutter-desktop lg:grid-cols-12"
          >
            <div
              className={
                practice.reverse
                  ? "flex flex-col justify-center pl-0 lg:col-span-6 lg:order-2 lg:pl-8"
                  : "flex flex-col justify-center pr-0 lg:col-span-6 lg:pr-8"
              }
            >
              <div className="mb-4 flex items-center gap-space-sm">
                <span className="text-label-sm text-primary-container bg-secondary-container/50 rounded-full px-3 py-1">
                  {practice.badge}
                </span>
              </div>
              <h2 className="text-headline-lg text-on-surface mb-4 tracking-tight">
                {practice.title}
              </h2>
              <p className="text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                {practice.description}
              </p>
              <div className="mb-8 grid grid-cols-2 gap-x-4 gap-y-3">
                {practice.items.map((item, itemIndex) => (
                  <div
                    key={`${practice.badge}-${itemIndex}`}
                    className="text-on-surface-variant flex items-center gap-2"
                  >
                    <FluentIcon
                      name="fluent-color:checkmark-circle-16"
                      size={16}
                    />
                    <span className="text-body-md">{item}</span>
                  </div>
                ))}
              </div>
              {practice.footer === "cadence" && (
                <div className="bg-surface-container-low flex items-center gap-4 rounded-2xl p-5 ring-1 ring-outline-variant/20">
                  <FluentIcon name="fluent-color:clock-32" size={32} />
                  <div className="flex-1">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-label-md text-on-surface font-medium">
                        {s.cadenceLabel}
                      </span>
                      <span className="text-caption text-secondary">
                        {s.cadenceValue}
                      </span>
                    </div>
                    <div className="bg-surface-container h-1.5 w-full overflow-hidden rounded-full">
                      <div className="bg-primary-container h-full w-4/5 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              {practice.footer === "formats" && (
                <div className="bg-surface-container-low flex items-center justify-between rounded-2xl p-5 ring-1 ring-outline-variant/20">
                  <div className="flex items-center gap-3">
                    <FluentIcon name="fluent-color:document-folder-24" size={28} />
                    <div>
                      <p className="text-label-md text-on-surface">
                        {s.formatsTitle}
                      </p>
                      <p className="text-caption text-on-surface-variant">
                        {s.formatsBody}
                      </p>
                    </div>
                  </div>
                  <span className="text-label-sm text-primary-container shrink-0 font-semibold">
                    {s.formatsBadge}
                  </span>
                </div>
              )}
              {practice.footer === "medium" && (
                <div className="bg-surface-container-low flex items-center justify-between rounded-2xl p-5 ring-1 ring-outline-variant/20">
                  <div className="flex items-center gap-3">
                    <FluentIcon name="fluent-color:paint-brush-24" size={28} />
                    <div>
                      <p className="text-label-md text-on-surface">
                        {s.mediumTitle}
                      </p>
                      <p className="text-caption text-on-surface-variant">
                        {s.mediumBody}
                      </p>
                    </div>
                  </div>
                  <span className="text-label-sm text-primary-container shrink-0 font-semibold">
                    {s.mediumBadge}
                  </span>
                </div>
              )}
            </div>

            <div
              className={
                practice.reverse ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"
              }
            >
              <div className="group">
                <IconShowcase
                  icon={practice.icon}
                  tint={practice.tint}
                  size={128}
                  className="shadow-md"
                />
              </div>
            </div>
          </MotionDiv>
        ))}
      </section>

      <MotionSection className="bg-surface-container-low w-full py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-12 max-w-2xl">
            <span className="text-label-sm text-secondary mb-3 block font-medium tracking-widest uppercase">
              {s.stackEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface tracking-tight">
              {s.stackTitle}
            </h2>
            <p className="text-body-lg text-on-surface-variant mt-4 leading-relaxed">
              {s.stackBody}
            </p>
          </MotionDiv>
          <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.techStack.map((group) => (
              <MotionItem
                key={group.group}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/15 p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-caption text-primary-container font-semibold tracking-wider uppercase">
                  {group.group}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-label-sm text-on-surface bg-surface-container-low rounded-full px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="w-full py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-14 max-w-2xl">
            <span className="text-label-sm text-secondary mb-3 block font-medium tracking-widest uppercase">
              {s.processEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface mb-4 tracking-tight">
              {s.processTitle}
            </h2>
            <p className="text-body-lg text-on-surface-variant">{s.processBody}</p>
          </MotionDiv>

          <MotionStagger className="grid grid-cols-1 gap-gutter-desktop md:grid-cols-2 lg:grid-cols-4">
            {t.processSteps.map((step, i) => (
              <MotionItem
                key={step.step}
                className="bg-surface-container-lowest flex h-full flex-col justify-between rounded-2xl border border-outline-variant/15 p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <FluentIcon
                    name={processIcons[i] ?? "fluent-color:apps-48"}
                    size={40}
                    className="mb-4"
                  />
                  <span className="text-caption text-primary-container font-semibold tracking-wider">
                    {step.step}
                  </span>
                  <h3 className="text-headline-md text-on-surface mb-2 mt-1">
                    {step.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed">
                    {step.body}
                  </p>
                </div>
                <div className="text-secondary mt-8 flex items-center gap-2 pt-4">
                  <span className="text-caption">{s.journeyNotes[i]}</span>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="bg-surface-container-low mx-auto w-full py-20">
        <div className="mx-auto max-w-4xl px-margin-desktop">
          <MotionDiv className="mb-12 text-center">
            <FluentIcon
              name="fluent-color:question-circle-48"
              size={48}
              className="mx-auto mb-4"
            />
            <span className="text-label-sm text-secondary mb-2 block font-medium tracking-widest uppercase">
              {s.faqEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface">{s.faqTitle}</h2>
          </MotionDiv>
          <MotionDiv delay={0.1}>
            <FaqAccordion />
          </MotionDiv>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-20 pb-24">
        <MotionDiv className="bg-primary-container text-on-primary relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-2xl p-10 md:flex-row md:items-center md:p-14">
          <div className="pointer-events-none absolute -right-6 -top-6 opacity-30">
            <FluentIcon name="fluent-color:send-48" size={120} />
          </div>
          <div className="relative z-10 max-w-xl">
            <span className="text-label-sm mb-2 block font-semibold tracking-widest uppercase opacity-80">
              {t.company.availability}
            </span>
            <h2 className="text-headline-lg mb-3 tracking-tight">{s.ctaTitle}</h2>
            <p className="text-base leading-relaxed opacity-90">{s.ctaBody}</p>
          </div>
          <div className="relative z-10 flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-[#1e3a8a] transition-opacity hover:opacity-95"
            >
              {s.ctaPrimary}
            </Link>
            <Link
              href="/work"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-8 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {s.ctaSecondary}
            </Link>
          </div>
        </MotionDiv>
      </MotionSection>
    </div>
  );
}
