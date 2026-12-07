"use client";

import {
  Clock3,
  Layers,
  Package,
  Timer,
  type LucideIcon,
} from "lucide-react";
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
    tones: ["#b3cde0", "#7fa7c8", "#5384ad", "#3f6d94"],
    light: {
      angle: 168,
      glow: "linear-gradient(64deg, transparent 30%, rgba(255,255,255,0.18) 48%, transparent 64%)",
    },
    glow: "#7fa7c8",
  },
  {
    detail: "dial",
    icon: Package,
    tones: ["#f4bba3", "#ef9270", "#e86f45", "#de5b33"],
    light: {
      angle: 205,
      glow: "linear-gradient(20deg, rgba(255,236,222,0.32) 0%, transparent 38%)",
    },
    glow: "#ef9270",
  },
  {
    detail: "ticks",
    icon: Layers,
    tones: ["#dfc463", "#cbb96b", "#adb77c", "#b7c98c"],
    light: {
      angle: 180,
      glow: "linear-gradient(180deg, transparent 52%, rgba(240,246,214,0.26) 78%, transparent 100%)",
    },
    glow: "#cbb96b",
  },
  {
    detail: "climb",
    icon: Clock3,
    tones: ["#4b201b", "#6b2c20", "#903e24", "#b5572e"],
    light: {
      angle: 145,
      glow: "linear-gradient(325deg, rgba(232,140,82,0.36) 0%, transparent 46%)",
    },
    glow: "#903e24",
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
    <SpinRingStats
      eyebrow={t.home.trustStatsEyebrow}
      title={t.home.trustStatsTitle}
      body={t.home.trustStatsBody}
      ariaLabel={t.home.trustStatsTitle}
      stats={stats}
    />
  );
}
