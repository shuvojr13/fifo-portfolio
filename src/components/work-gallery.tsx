"use client";

import { useMemo, useState } from "react";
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
      <MotionDiv className="-mt-4 mb-16 flex items-center justify-between overflow-x-auto border-b border-surface-container-high pb-4 md:-mt-8">
        <div className="flex items-center gap-space-sm sm:gap-space-md">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              className={cn(
                "text-label-md rounded-full px-4 py-2 transition-all duration-200",
                active === filter.id
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container",
              )}
            >
              {filter.label}
            </button>
          ))}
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
                "group card-glow flex flex-col overflow-hidden rounded-3xl bg-surface-container-lowest/90 ring-1 ring-outline-variant/15 transition-all duration-500 ease-out",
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
                <h3 className="text-headline-md text-on-surface transition-colors group-hover:text-primary-container">
                  {project.title}
                </h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-caption rounded-full bg-gradient-to-r from-sky-50 to-violet-50 px-2.5 py-1 text-on-surface-variant ring-1 ring-sky-100 dark:from-sky-950/40 dark:to-violet-950/40 dark:ring-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-label-sm text-primary-container mt-1 font-medium">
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
