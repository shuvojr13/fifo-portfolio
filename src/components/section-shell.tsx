"use client";

import { cn } from "cn";
import type { ReactNode } from "react";
import { MotionSection } from "@/components/motion";
import { Eyebrow } from "@/components/ui-kit";

const bands = {
  plain: "bg-surface",
  soft: "bg-surface-container-low",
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
          <div className="pointer-events-none absolute -top-24 left-[-10%] size-72 animate-blob rounded-full bg-emerald-400/15 blur-3xl dark:bg-emerald-500/10" />
          <div className="pointer-events-none absolute top-1/3 right-[-8%] size-80 animate-blob-delayed rounded-full bg-red-400/10 blur-3xl dark:bg-red-500/10" />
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
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-on-surface mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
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
