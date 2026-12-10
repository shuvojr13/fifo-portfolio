"use client";

import {
  Clock3,
  Layers,
  Package,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/section-shell";
import {
  SpinRingStats,
  type Detail,
  type Light,
  type SpinRingStat,
} from "@/components/ui/spin-ring-stats";
import { useMessages } from "@/content/i18n";

type Visual = {
  detail: Detail;
  icon: LucideIcon;
  tones: [string, string, string, string];
  light: Light;
  glow: string;
};

const VISUALS: Visual[] = [
  {
    detail: "meter",
    icon: Timer,
    tones: ["#a7dcc4", "#6cc39b", "#2f9c6e", "#137452"],
    light: {
      angle: 168,
      glow: "linear-gradient(64deg, transparent 30%, rgba(255,255,255,0.18) 48%, transparent 64%)",
    },
    glow: "#2f9c6e",
  },
  {
    detail: "dial",
    icon: Package,
    tones: ["#f8b9b2", "#f08378", "#e2483b", "#c5291e"],
    light: {
      angle: 205,
      glow: "linear-gradient(20deg, rgba(255,236,222,0.32) 0%, transparent 38%)",
    },
    glow: "#e2483b",
  },
  {
    detail: "ticks",
    icon: Layers,
    tones: ["#e7cf7a", "#d4b65a", "#b39a45", "#8f7a33"],
    light: {
      angle: 180,
      glow: "linear-gradient(180deg, transparent 52%, rgba(240,246,214,0.26) 78%, transparent 100%)",
    },
    glow: "#d4b65a",
  },
  {
    detail: "climb",
    icon: Clock3,
    tones: ["#1f3b33", "#245246", "#2b6b59", "#3a8a72"],
    light: {
      angle: 145,
      glow: "linear-gradient(325deg, rgba(110,231,183,0.3) 0%, transparent 46%)",
    },
    glow: "#2b6b59",
  },
];

export function TrustSpinRing() {
  const t = useMessages();

  const stats: SpinRingStat[] = t.trustStats.map((stat, i) => {
    const visual = VISUALS[i % VISUALS.length]!;
    return {
      title: stat.title,
      value: stat.value,
      unit: stat.unit,
      note: stat.note,
      ...visual,
    };
  });

  return (
    <div className="pt-20 md:pt-24">
      <div className="mx-auto max-w-6xl px-margin-desktop">
        <SectionHeading
          eyebrow={t.home.trustStatsEyebrow}
          title={t.home.trustStatsTitle}
          body={t.home.trustStatsBody}
          className="mb-0 md:mb-0"
        />
      </div>
      <SpinRingStats
        ariaLabel={t.home.trustStatsTitle}
        stats={stats}
        className="pt-4! md:pt-4!"
      />
    </div>
  );
}
