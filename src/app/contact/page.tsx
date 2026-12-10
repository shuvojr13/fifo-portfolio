"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import {
  MotionDiv,
  MotionItem,
  MotionSection,
  MotionStagger,
} from "@/components/motion";
import { SectionHeading } from "@/components/section-shell";
import { PageHero, cardClass } from "@/components/ui-kit";
import { useMessages } from "@/content/i18n";
import { usePreferences } from "@/lib/preferences";

export default function ContactPage() {
  const t = useMessages();
  const { locale } = usePreferences();
  const c = t.contactPage;
  const isBn = locale === "bn";

  const channels = [
    {
      icon: Mail,
      label: isBn ? "ইমেইল" : "Email",
      value: t.company.email,
      href: `mailto:${t.company.email}`,
      note: c.channelEmailNote,
    },
    {
      icon: Phone,
      label: isBn ? "ফোন" : "Phone",
      value: t.company.phone,
      href: `tel:${t.company.phone.replace(/\s/g, "")}`,
      note: c.channelPhoneNote,
    },
    {
      icon: MapPin,
      label: isBn ? "স্টুডিও" : "Studios",
      value: t.company.locations.join(" & "),
      href: undefined as string | undefined,
      note: c.channelStudiosNote,
    },
  ];

  const assurances = [
    { icon: Clock, text: c.replyNote },
    { icon: ShieldCheck, text: c.privateNote },
    { icon: MessageSquareText, text: c.discoveryNote },
  ];

  return (
    <div className="flex w-full flex-col">
      <PageHero eyebrow={c.eyebrow} title={c.title} body={c.body}>
        <MotionDiv delay={0.15} className="mt-8 flex flex-wrap gap-3">
          {assurances.map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="text-caption text-on-surface bg-surface-container-lowest inline-flex items-center gap-2 rounded-full px-3.5 py-2 ring-1 ring-outline-variant/40 dark:ring-white/10"
            >
              <Icon className="text-primary-container dark:text-primary size-4" strokeWidth={1.75} />
              {text}
            </span>
          ))}
        </MotionDiv>
      </PageHero>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-16 md:py-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <MotionDiv className="lg:col-span-7">
            <ContactForm />
          </MotionDiv>

          <MotionStagger delay={0.1} className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-5">
            <MotionItem hover={false} className={`p-7 ${cardClass}`}>
              <h2 className="text-headline-md text-on-surface">{c.channelsTitle}</h2>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.channelsBody}
              </p>
              <ul className="mt-6 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const inner = (
                    <>
                      <span className="bg-primary-container/10 text-primary-container dark:text-primary flex size-11 shrink-0 items-center justify-center rounded-2xl">
                        <Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="text-caption text-on-surface-variant block tracking-wider uppercase">
                          {channel.label}
                        </span>
                        <span className="text-label-md text-on-surface block truncate font-semibold">
                          {channel.value}
                        </span>
                        <span className="text-caption text-on-surface-variant block">
                          {channel.note}
                        </span>
                      </span>
                      {channel.href ? (
                        <ArrowUpRight className="text-on-surface-variant size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                      ) : null}
                    </>
                  );
                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="group hover:bg-surface-container-low -mx-3 flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="-mx-3 flex items-center gap-3 px-3 py-2.5">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </MotionItem>

            <MotionItem hover={false} className={`p-7 ${cardClass}`}>
              <h2 className="text-headline-md text-on-surface">{c.tipsTitle}</h2>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.tipsBody}
              </p>
              <ol className="mt-5 space-y-3">
                {c.tips.map((tip, i) => (
                  <li
                    key={tip}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="bg-primary-container/10 text-primary-container dark:text-primary flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                      {i + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ol>
            </MotionItem>

            <MotionItem hover={false} className="bg-brand-gradient relative overflow-hidden rounded-3xl p-7 text-white">
              <div className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-[var(--brand-red)]/25 blur-3xl" />
              <p className="text-caption relative tracking-widest text-white/75 uppercase">
                {c.availabilityLabel}
              </p>
              <p className="text-headline-md relative mt-2">{t.company.availability}</p>
              <p className="text-body-md relative mt-3 leading-relaxed text-white/85">
                {c.availabilityBody}
              </p>
              <Link
                href="/about"
                className="text-label-md relative mt-5 inline-flex underline underline-offset-4 opacity-90 transition hover:opacity-100"
              >
                {c.learnHow}
              </Link>
            </MotionItem>
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <SectionHeading eyebrow={c.afterEyebrow} title={c.afterTitle} />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {c.process.map((item, i) => (
              <MotionItem key={item.step} className={`p-7 ${cardClass}`}>
                <span className="bg-primary-container flex size-10 items-center justify-center rounded-full text-sm font-bold text-white">
                  {i + 1}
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

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-20 pb-24">
        <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { href: "/service", label: c.exploreLabel, title: c.exploreTitle, body: c.exploreBody },
            { href: "/work", label: c.portfolioLabel, title: c.portfolioTitle, body: c.portfolioBody },
          ].map((card) => (
            <MotionItem key={card.href}>
              <Link href={card.href} className={`group flex h-full items-start justify-between gap-6 p-8 ${cardClass}`}>
                <div>
                  <p className="text-caption text-primary-container dark:text-primary font-semibold tracking-widest uppercase">
                    {card.label}
                  </p>
                  <h3 className="text-headline-md text-on-surface mt-2">{card.title}</h3>
                  <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                    {card.body}
                  </p>
                </div>
                <span className="bg-surface-container text-on-surface-variant flex size-10 shrink-0 items-center justify-center rounded-full transition-all group-hover:bg-primary-container group-hover:text-white">
                  <ArrowUpRight className="size-4" strokeWidth={1.75} />
                </span>
              </Link>
            </MotionItem>
          ))}
        </MotionStagger>
      </MotionSection>
    </div>
  );
}
