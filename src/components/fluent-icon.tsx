"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { cn } from "cn";

/** Fluent UI System Color icons via Iconify — https://icon-sets.iconify.design/fluent-color/ */
export type FluentIconName = `fluent-color:${string}`;

export function FluentIcon({
  name,
  size = 48,
  className,
}: {
  name: string;
  size?: number | string;
  className?: string;
}) {
  const icon = name.startsWith("fluent-color:")
    ? name
    : (`fluent-color:${name}` as FluentIconName);

  return (
    <Icon
      icon={icon}
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
    />
  );
}

export type ShowcaseTint =
  | "indigo"
  | "sky"
  | "amber"
  | "rose"
  | "emerald"
  | "violet";

/** Soft gradient panel that showcases a large Fluent Color icon */
export function IconShowcase({
  icon,
  className,
  size = 112,
  tint = "indigo",
  float = true,
}: {
  icon: string;
  className?: string;
  size?: number;
  tint?: ShowcaseTint;
  float?: boolean;
}) {
  const tints: Record<ShowcaseTint, string> = {
    indigo:
      "from-emerald-200/70 via-teal-50 to-white dark:from-emerald-500/20 dark:via-teal-900/20 dark:to-transparent",
    sky: "from-teal-200/70 via-cyan-50 to-white dark:from-teal-500/20 dark:via-cyan-900/20 dark:to-transparent",
    amber:
      "from-amber-200/80 via-orange-50 to-white dark:from-amber-500/20 dark:via-orange-900/20 dark:to-transparent",
    rose: "from-red-200/70 via-rose-50 to-white dark:from-red-500/20 dark:via-rose-900/20 dark:to-transparent",
    emerald:
      "from-green-200/70 via-lime-50 to-white dark:from-green-500/20 dark:via-lime-900/15 dark:to-transparent",
    violet:
      "from-orange-200/70 via-red-50 to-white dark:from-orange-500/20 dark:via-red-900/15 dark:to-transparent",
  };

  const blob: Record<ShowcaseTint, string> = {
    indigo: "bg-emerald-400/30",
    sky: "bg-teal-400/30",
    amber: "bg-amber-400/35",
    rose: "bg-red-400/25",
    emerald: "bg-green-400/30",
    violet: "bg-orange-400/30",
  };

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br shadow-sm ring-1 ring-white/40 transition-shadow duration-500 group-hover:shadow-lg dark:ring-white/10",
        tints[tint],
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.7),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_55%)]" />
      <div
        className={cn(
          "pointer-events-none absolute -right-8 -bottom-10 size-44 animate-blob rounded-full blur-2xl",
          blob[tint],
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute -top-6 -left-6 size-28 animate-blob-delayed rounded-full blur-2xl",
          blob[tint],
        )}
      />
      <motion.div
        className="relative z-10"
        animate={
          float
            ? { y: [0, -10, 0], rotate: [0, -3, 0] }
            : undefined
        }
        transition={
          float
            ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        whileHover={{ scale: 1.12, rotate: 4 }}
      >
        <FluentIcon name={icon} size={size} className="drop-shadow-lg" />
      </motion.div>
    </div>
  );
}
