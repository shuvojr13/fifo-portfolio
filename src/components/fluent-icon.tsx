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
      "from-indigo-300/50 via-blue-100/70 to-violet-100/60 dark:from-indigo-500/25 dark:via-blue-900/30 dark:to-violet-900/20",
    sky: "from-sky-300/50 via-cyan-100/70 to-blue-100/60 dark:from-sky-500/25 dark:via-cyan-900/25 dark:to-blue-900/20",
    amber:
      "from-amber-300/55 via-orange-100/70 to-yellow-100/60 dark:from-amber-500/25 dark:via-orange-900/25 dark:to-yellow-900/15",
    rose: "from-rose-300/50 via-pink-100/70 to-fuchsia-100/55 dark:from-rose-500/25 dark:via-pink-900/25 dark:to-fuchsia-900/15",
    emerald:
      "from-emerald-300/50 via-teal-100/70 to-lime-100/55 dark:from-emerald-500/25 dark:via-teal-900/25 dark:to-lime-900/15",
    violet:
      "from-violet-300/55 via-purple-100/70 to-indigo-100/55 dark:from-violet-500/25 dark:via-purple-900/25 dark:to-indigo-900/20",
  };

  const blob: Record<ShowcaseTint, string> = {
    indigo: "bg-indigo-400/35",
    sky: "bg-sky-400/35",
    amber: "bg-amber-400/40",
    rose: "bg-rose-400/35",
    emerald: "bg-emerald-400/35",
    violet: "bg-violet-400/35",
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
