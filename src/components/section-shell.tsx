"use client";

import { cn } from "cn";
import type { ReactNode } from "react";
import { MotionSection } from "@/components/motion";

const bands = {
  plain: "bg-surface",
  soft: "bg-surface-container-low",
  indigo:
    "bg-[linear-gradient(180deg,#eef2ff_0%,#f7f9fb_48%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#1a1f3a_0%,#191c1e_55%,#191c1e_100%)]",
  sky: "bg-[linear-gradient(180deg,#e0f2fe_0%,#f7f9fb_50%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#0c2438_0%,#191c1e_55%,#191c1e_100%)]",
  amber:
    "bg-[linear-gradient(180deg,#fff7ed_0%,#f7f9fb_50%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#3a2714_0%,#191c1e_55%,#191c1e_100%)]",
  rose: "bg-[linear-gradient(180deg,#fff1f2_0%,#f7f9fb_50%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#3a1520_0%,#191c1e_55%,#191c1e_100%)]",
  emerald:
    "bg-[linear-gradient(180deg,#ecfdf5_0%,#f7f9fb_50%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#0f2a22_0%,#191c1e_55%,#191c1e_100%)]",
  violet:
    "bg-[linear-gradient(180deg,#f5f3ff_0%,#f7f9fb_50%,#f7f9fb_100%)] dark:bg-[linear-gradient(180deg,#2a1a3d_0%,#191c1e_55%,#191c1e_100%)]",
  mesh: "bg-mesh-aurora",
} as const;

export type SectionBand = keyof typeof bands;

export function SectionShell({
  children,
  className,
  band = "plain",
  id,
  blobs = false,
}: {
  children: ReactNode;
  className?: string;
  band?: SectionBand;
  id?: string;
  blobs?: boolean;
}) {
  return (
    <MotionSection
      id={id}
      className={cn("relative w-full overflow-hidden", bands[band], className)}
    >
      {blobs && (
        <>
          <div className="pointer-events-none absolute -top-24 left-[-10%] size-72 animate-blob rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/10" />
          <div className="pointer-events-none absolute top-1/3 right-[-8%] size-80 animate-blob-delayed rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 size-64 animate-blob-slow rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10" />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </MotionSection>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12 max-w-2xl md:mb-16",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span className="text-caption inline-flex items-center gap-2 rounded-full bg-primary-container/10 px-3 py-1 font-semibold tracking-widest text-primary-container uppercase ring-1 ring-primary-container/15">
        <span className="size-1.5 animate-pulse rounded-full bg-primary-container" />
        {eyebrow}
      </span>
      <h2 className="text-headline-lg text-on-surface mt-4 tracking-tight text-balance">
        {title}
      </h2>
      {body ? (
        <p className="text-body-lg text-on-surface-variant mt-4 leading-relaxed">
          {body}
        </p>
      ) : null}
    </div>
  );
}
