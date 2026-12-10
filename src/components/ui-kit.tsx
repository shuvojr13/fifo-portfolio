"use client";

import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { cn } from "cn";
import type { ReactNode } from "react";
import { MotionDiv } from "@/components/motion";

/* Shared building blocks so every page speaks the same visual language. */

export function Eyebrow({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "inverse";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-caption inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold tracking-widest uppercase",
        tone === "brand"
          ? "bg-primary-container/10 text-primary-container ring-1 ring-primary-container/15 dark:text-primary"
          : "bg-white/10 text-white/85 ring-1 ring-white/20",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          tone === "brand" ? "bg-[var(--brand-red)]" : "bg-white",
        )}
      />
      {children}
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "inverse" | "ghostInverse";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-white shadow-md shadow-primary-container/20 hover:bg-primary",
  secondary:
    "bg-surface-container-lowest text-on-surface ring-1 ring-outline-variant/60 hover:bg-surface-container hover:ring-outline-variant",
  inverse: "bg-white text-primary-container shadow-lg hover:bg-white/90",
  ghostInverse:
    "border border-white/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/btn inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-medium transition-all duration-200 active:scale-[0.98]",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
      {arrow ? (
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
          strokeWidth={1.75}
        />
      ) : null}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  actions,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-mesh-aurora relative w-full overflow-hidden border-b border-outline-variant/30">
      <div className="mx-auto w-full max-w-7xl px-margin-desktop pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <MotionDiv variant="blurIn" className="max-w-3xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-on-surface mt-5 text-4xl font-bold tracking-tight text-balance md:text-5xl">
              {title}
            </h1>
            {body ? (
              <p className="text-body-lg text-on-surface-variant mt-5 max-w-2xl leading-relaxed">
                {body}
              </p>
            ) : null}
            {actions ? (
              <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
            ) : null}
          </MotionDiv>
          {aside ? (
            <MotionDiv delay={0.15} className="shrink-0">
              {aside}
            </MotionDiv>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function CtaBanner({
  eyebrow,
  title,
  body,
  primary,
  secondary,
  responseTime,
  location,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  responseTime?: string;
  location?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-margin-desktop">
      <MotionDiv
        variant="scaleIn"
        className="bg-brand-gradient relative flex flex-col items-start justify-between gap-10 overflow-hidden rounded-3xl p-8 text-white shadow-xl shadow-primary-container/25 md:flex-row md:items-center md:p-14"
      >
        <div className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-[var(--brand-red)]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-10 size-72 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="relative z-10 max-w-xl">
          {eyebrow ? <Eyebrow tone="inverse">{eyebrow}</Eyebrow> : null}
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/85">{body}</p>
          {responseTime || location ? (
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/80">
              {responseTime ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" strokeWidth={1.75} />
                  {responseTime}
                </span>
              ) : null}
              {location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" strokeWidth={1.75} />
                  {location}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="relative z-10 flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row md:flex-col">
          <ButtonLink href={primary.href} variant="inverse" arrow>
            {primary.label}
          </ButtonLink>
          {secondary ? (
            <ButtonLink href={secondary.href} variant="ghostInverse">
              {secondary.label}
            </ButtonLink>
          ) : null}
        </div>
      </MotionDiv>
    </div>
  );
}

/** Consistent card surface used across pages. */
export const cardClass =
  "card-glow rounded-3xl bg-surface-container-lowest ring-1 ring-outline-variant/40 dark:ring-white/10";
