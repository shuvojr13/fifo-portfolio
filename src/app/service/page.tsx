"use client";

import { FaqAccordion } from "@/components/faq-accordion";
import { FluentIcon, IconShowcase } from "@/components/fluent-icon";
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
      <PageHero
        eyebrow={s.eyebrow}
        title={s.title}
        body={`${t.company.description} ${s.body}`}
        actions={
          <>
            <ButtonLink href="/contact" arrow>
              {s.ctaPrimary}
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              {s.ctaSecondary}
            </ButtonLink>
          </>
        }
      />

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-20 md:py-24">
        <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.serviceOfferings.map((service, i) => {
            const icon = serviceIcons[i] ?? "fluent-color:apps-48";
            return (
              <MotionItem
                key={service.id}
                className={`group flex flex-col p-7 ${cardClass}`}
              >
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-container/10">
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
          <SectionHeading
            eyebrow={s.engagementEyebrow}
            title={s.engagementTitle}
            body={s.engagementBody}
          />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.engagementModels.map((model, i) => (
              <MotionItem
                key={model.title}
                className={`flex h-full flex-col p-7 ${cardClass}`}
              >
                <FluentIcon
                  name={engagementIcons[i] ?? "fluent-color:calendar-16"}
                  size={36}
                  className="mb-4"
                />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-headline-md text-on-surface">{model.title}</h3>
                  <span className="text-caption text-primary-container dark:text-primary shrink-0 rounded-full bg-primary-container/10 px-2.5 py-1 font-semibold">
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
        <SectionHeading
          eyebrow={s.disciplinesEyebrow}
          title={s.disciplinesTitle}
          className="mb-0 md:mb-0"
        />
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
                <span className="text-label-sm text-primary-container dark:text-primary rounded-full bg-primary-container/10 px-3 py-1 font-semibold">
                  {practice.badge}
                </span>
              </div>
              <h2 className="text-on-surface mb-4 text-2xl font-bold tracking-tight md:text-3xl">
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
          <SectionHeading
            eyebrow={s.stackEyebrow}
            title={s.stackTitle}
            body={s.stackBody}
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
          <SectionHeading
            eyebrow={s.processEyebrow}
            title={s.processTitle}
            body={s.processBody}
          />

          <MotionStagger className="grid grid-cols-1 gap-gutter-desktop md:grid-cols-2 lg:grid-cols-4">
            {t.processSteps.map((step, i) => (
              <MotionItem
                key={step.step}
                className={`flex h-full flex-col justify-between p-7 ${cardClass}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="bg-primary-container flex size-10 items-center justify-center rounded-full text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <FluentIcon
                      name={processIcons[i] ?? "fluent-color:apps-48"}
                      size={32}
                    />
                  </div>
                  <h3 className="text-headline-md text-on-surface mb-2 mt-1">
                    {step.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed">
                    {step.body}
                  </p>
                </div>
                <div className="text-on-surface-variant mt-6 flex items-center gap-2 border-t border-outline-variant/30 pt-4">
                  <span className="text-caption">{s.journeyNotes[i]}</span>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="bg-surface-container-low mx-auto w-full py-20">
        <div className="mx-auto max-w-4xl px-margin-desktop">
          <SectionHeading
            eyebrow={s.faqEyebrow}
            title={s.faqTitle}
            align="center"
          />
          <FaqAccordion />
        </div>
      </MotionSection>

      <section className="w-full py-20 md:py-24">
        <CtaBanner
          eyebrow={t.company.availability}
          title={s.ctaTitle}
          body={s.ctaBody}
          primary={{ href: "/contact", label: s.ctaPrimary }}
          secondary={{ href: "/work", label: s.ctaSecondary }}
          responseTime={t.company.responseTime}
        />
      </section>
    </div>
  );
}
