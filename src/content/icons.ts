/** Fluent Color icon map — https://icon-sets.iconify.design/fluent-color/ */

export const projectIcons = {
  "harbor-ledger": {
    icon: "fluent-color:chart-multiple-48",
    tint: "indigo" as const,
  },
  "kinfolk-roast": {
    icon: "fluent-color:food-48",
    tint: "amber" as const,
  },
  "solace-journal": {
    icon: "fluent-color:notebook-32",
    tint: "sky" as const,
  },
  "botanica-guides": {
    icon: "fluent-color:design-ideas-48",
    tint: "emerald" as const,
  },
  "archipelago-press": {
    icon: "fluent-color:book-open-48",
    tint: "violet" as const,
  },
  "aura-living": {
    icon: "fluent-color:building-home-32",
    tint: "rose" as const,
  },
} as const;

export const craftIcons = [
  {
    clipId: "clip-original",
    icon: "fluent-color:code-block-48",
    tint: "indigo" as const,
  },
  {
    clipId: "clip-hexagons",
    icon: "fluent-color:paint-brush-32",
    tint: "amber" as const,
  },
  {
    clipId: "clip-pixels",
    icon: "fluent-color:image-48",
    tint: "rose" as const,
  },
] as const;

export const serviceIcons = [
  "fluent-color:code-block-48",
  "fluent-color:phone-laptop-32",
  "fluent-color:design-ideas-48",
  "fluent-color:paint-brush-32",
] as const;

export const processIcons = [
  "fluent-color:search-sparkle-48",
  "fluent-color:clipboard-text-edit-32",
  "fluent-color:wrench-screwdriver-32",
  "fluent-color:checkmark-circle-48",
] as const;

export const whyUsIcons = [
  "fluent-color:lightbulb-filament-48",
  "fluent-color:person-starburst-48",
  "fluent-color:shield-checkmark-48",
  "fluent-color:people-team-48",
] as const;

export const engagementIcons = [
  "fluent-color:calendar-data-bar-28",
  "fluent-color:toolbox-32",
  "fluent-color:people-sync-32",
] as const;

export type ProjectId = keyof typeof projectIcons;
