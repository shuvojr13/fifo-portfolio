"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "cn";
import { MotionDiv, MotionItem, MotionStagger } from "@/components/motion";
import { IconShowcase } from "@/components/fluent-icon";
import { useMessages } from "@/content/i18n";
import { projectIcons, type ProjectId } from "@/content/icons";
import { usePreferences } from "@/lib/preferences";

type CraftCategory = "web" | "graphic" | "illustration";
type Category = "all" | CraftCategory;

export function WorkGallery() {
  const t = useMessages();
  const { locale } = usePreferences();
  const [active, setActive] = useState<Category>("all");

  const filters = useMemo(
    () =>
      [
        { id: "all" as const, label: locale === "bn" ? "সব" : "All" },
        {
          id: "web" as const,
          label: locale === "bn" ? "ওয়েব ও অ্যাপ" : "Web & Apps",
        },
        {
          id: "graphic" as const,
          label: locale === "bn" ? "গ্রাফিক ডিজাইন" : "Graphic Design",
        },
        {
          id: "illustration" as const,
          label: locale === "bn" ? "ইলাস্ট্রেশন" : "Illustration",
        },
      ] as const,
    [locale],
  );

  const filteredLabel = locale === "bn" ? "ফিল্টার করা ভিউ" : "Filtered View";

  const visible = t.portfolio.projects.filter(
    (project) => active === "all" || project.category === active,
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-margin-desktop pb-28">
      <MotionDiv className="mb-12 flex items-center justify-between gap-4 overflow-x-auto pb-1">
        <div
          role="tablist"
          className="bg-surface-container-low inline-flex items-center gap-1 rounded-full p-1 ring-1 ring-outline-variant/40"
        >
          {filters.map((filter) => {
            const selected = active === filter.id;
            const count =
              filter.id === "all"
                ? t.portfolio.projects.length
                : t.portfolio.projects.filter((p) => p.category === filter.id).length;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(filter.id)}
                className={cn(
                  "text-label-md relative inline-flex items-center gap-2 rounded-full px-4 py-2 whitespace-nowrap transition-colors duration-200",
                  selected
                    ? "text-white"
                    : "text-on-surface-variant hover:text-on-surface",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="work-filter"
                    className="bg-primary-container absolute inset-0 -z-0 rounded-full shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{filter.label}</span>
                <span
                  className={cn(
                    "relative rounded-full px-1.5 text-[11px] tabular-nums",
                    selected ? "bg-white/20" : "bg-surface-container",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <div className="text-on-surface-variant text-caption hidden items-center gap-space-xs sm:flex">
          <SlidersHorizontal className="size-4" strokeWidth={1.75} />
          <span>{filteredLabel}</span>
        </div>
      </MotionDiv>

      <MotionStagger
        key={active}
        className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2"
      >
        {visible.map((project) => {
          const visual = projectIcons[project.id as ProjectId] ?? {
            icon: "fluent-color:apps-48",
            tint: "indigo" as const,
          };

          return (
            <MotionItem
              key={project.id}
              className={cn(
                "group card-glow flex flex-col overflow-hidden rounded-3xl bg-surface-container-lowest ring-1 ring-outline-variant/40 transition-all duration-500 ease-out dark:ring-white/10",
                project.offset && "md:translate-y-10",
              )}
            >
              <div className="relative overflow-hidden">
                <IconShowcase
                  icon={visual.icon}
                  tint={visual.tint}
                  size={100}
                  className="rounded-none"
                />
                <div className="absolute top-4 left-4">
                  <span className="text-label-sm text-on-surface inline-flex items-center rounded-full bg-white/95 px-3 py-1 shadow-sm backdrop-blur-md ring-1 ring-white/60 dark:bg-black/50 dark:text-white">
                    {project.tag}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 p-6">
                <div className="text-caption text-on-surface-variant flex justify-between">
                  <span>{project.index}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-headline-md text-on-surface transition-colors group-hover:text-primary-container dark:group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-caption text-on-surface-variant rounded-full bg-primary-container/5 px-2.5 py-1 ring-1 ring-primary-container/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-label-sm text-primary-container dark:text-primary mt-1 font-medium">
                  {project.meta}
                </p>
              </div>
            </MotionItem>
          );
        })}
      </MotionStagger>
    </div>
  );
}
