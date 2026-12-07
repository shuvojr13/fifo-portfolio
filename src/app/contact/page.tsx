"use client";

import Link from "next/link";
import {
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
      href: "tel:+41440000000",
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

  return (
    <div className="flex w-full flex-col">
      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop pt-12 pb-12 md:pt-20 md:pb-16">
        <MotionDiv className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-space-xs">
            <span className="bg-primary-container h-1.5 w-1.5 rounded-full" />
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {c.eyebrow}
            </span>
          </div>
          <h1 className="text-display-lg text-on-surface tracking-tight">{c.title}</h1>
          <p className="text-body-lg text-on-surface-variant mt-6 max-w-2xl leading-relaxed font-light">
            {c.body}
          </p>
        </MotionDiv>

        <MotionDiv delay={0.15} className="mt-10 flex flex-wrap items-center gap-6">
          <div className="text-caption text-on-surface-variant flex items-center gap-2">
            <Clock className="text-primary-container size-4" strokeWidth={1.75} />
            {c.replyNote}
          </div>
          <div className="text-caption text-on-surface-variant flex items-center gap-2">
            <ShieldCheck className="text-primary-container size-4" strokeWidth={1.75} />
            {c.privateNote}
          </div>
          <div className="text-caption text-on-surface-variant flex items-center gap-2">
            <MessageSquareText className="text-primary-container size-4" strokeWidth={1.75} />
            {c.discoveryNote}
          </div>
        </MotionDiv>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop pb-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <MotionDiv className="lg:col-span-7">
            <ContactForm />
          </MotionDiv>

          <MotionStagger delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
            <MotionItem className="bg-surface-container-low rounded-2xl p-7">
              <h2 className="text-headline-md text-on-surface">{c.channelsTitle}</h2>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.channelsBody}
              </p>
              <ul className="mt-6 space-y-5">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const value = channel.href ? (
                    <a
                      href={channel.href}
                      className="text-label-md text-on-surface hover:text-primary-container font-medium transition-colors"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="text-label-md text-on-surface font-medium">
                      {channel.value}
                    </span>
                  );

                  return (
                    <li key={channel.label} className="flex gap-3">
                      <div className="bg-surface-container-lowest text-primary-container flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm">
                        <Icon className="size-4" strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-caption text-secondary tracking-wider uppercase">
                          {channel.label}
                        </p>
                        <div className="mt-0.5">{value}</div>
                        <p className="text-caption text-on-surface-variant mt-0.5">
                          {channel.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </MotionItem>

            <MotionItem className="bg-surface-container-lowest rounded-2xl border border-outline-variant/15 p-7 shadow-sm">
              <h2 className="text-headline-md text-on-surface">{c.tipsTitle}</h2>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.tipsBody}
              </p>
              <ul className="mt-5 space-y-3">
                {c.tips.map((tip) => (
                  <li
                    key={tip}
                    className="text-body-md text-on-surface-variant flex items-start gap-3 leading-relaxed"
                  >
                    <span className="bg-primary-container mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {tip}
                  </li>
                ))}
              </ul>
            </MotionItem>

            <MotionItem className="bg-primary-container text-on-primary rounded-2xl p-7">
              <p className="text-caption tracking-widest uppercase opacity-80">
                {c.availabilityLabel}
              </p>
              <p className="text-headline-md mt-2">{t.company.availability}</p>
              <p className="text-body-md mt-3 opacity-90 leading-relaxed">
                {c.availabilityBody}
              </p>
              <Link
                href="/about"
                className="text-label-md mt-5 inline-flex underline underline-offset-4 opacity-90 transition hover:opacity-100"
              >
                {c.learnHow}
              </Link>
            </MotionItem>
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="bg-surface-container-low w-full py-24">
        <div className="mx-auto max-w-7xl px-margin-desktop">
          <MotionDiv className="mb-12 max-w-2xl">
            <span className="text-label-sm text-secondary font-medium tracking-widest uppercase">
              {c.afterEyebrow}
            </span>
            <h2 className="text-headline-lg text-on-surface mt-3 tracking-tight">
              {c.afterTitle}
            </h2>
          </MotionDiv>
          <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.process.map((item) => (
              <MotionItem
                key={item.step}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 p-7 shadow-sm"
              >
                <span className="text-display-lg text-primary-container/20 font-bold">
                  {item.step}
                </span>
                <h3 className="text-headline-md text-on-surface mt-2">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {item.body}
                </p>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto w-full max-w-7xl px-margin-desktop py-20 pb-24">
        <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <MotionItem>
            <Link
              href="/service"
              className="bg-surface-container-lowest group block rounded-2xl border border-outline-variant/15 p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-caption text-secondary tracking-widest uppercase">
                {c.exploreLabel}
              </p>
              <h3 className="text-headline-md text-on-surface group-hover:text-primary-container mt-2 transition-colors">
                {c.exploreTitle}
              </h3>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.exploreBody}
              </p>
            </Link>
          </MotionItem>
          <MotionItem>
            <Link
              href="/work"
              className="bg-surface-container-lowest group block rounded-2xl border border-outline-variant/15 p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-caption text-secondary tracking-widest uppercase">
                {c.portfolioLabel}
              </p>
              <h3 className="text-headline-md text-on-surface group-hover:text-primary-container mt-2 transition-colors">
                {c.portfolioTitle}
              </h3>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                {c.portfolioBody}
              </p>
            </Link>
          </MotionItem>
        </MotionStagger>
      </MotionSection>
    </div>
  );
}
