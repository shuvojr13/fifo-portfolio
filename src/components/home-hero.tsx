"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { GLSLHills } from "@/components/ui/glsl-hills";
import { MotionDiv } from "@/components/motion";
import { ButtonLink, Eyebrow } from "@/components/ui-kit";
import { useMessages } from "@/content/i18n";

/** Rising bubble field — soft orbs floating up through the hero */
const bubbles = [
  { left: "6%", size: 18, delay: 0, duration: 11, drift: 18, opacity: 0.35 },
  { left: "14%", size: 42, delay: 1.2, duration: 14, drift: -22, opacity: 0.22 },
  { left: "22%", size: 12, delay: 3.5, duration: 9, drift: 12, opacity: 0.4 },
  { left: "31%", size: 28, delay: 0.6, duration: 13, drift: -16, opacity: 0.28 },
  { left: "42%", size: 16, delay: 4.1, duration: 10, drift: 20, opacity: 0.32 },
  { left: "52%", size: 36, delay: 2.0, duration: 15, drift: -14, opacity: 0.2 },
  { left: "61%", size: 14, delay: 5.2, duration: 8.5, drift: 10, opacity: 0.38 },
  { left: "70%", size: 48, delay: 1.5, duration: 16, drift: -24, opacity: 0.18 },
  { left: "78%", size: 20, delay: 3.0, duration: 11.5, drift: 15, opacity: 0.3 },
  { left: "86%", size: 32, delay: 0.3, duration: 12.5, drift: -18, opacity: 0.25 },
  { left: "92%", size: 12, delay: 4.8, duration: 9.5, drift: 8, opacity: 0.36 },
  { left: "10%", size: 24, delay: 6.0, duration: 13.5, drift: -12, opacity: 0.26 },
  { left: "48%", size: 10, delay: 2.8, duration: 8, drift: 14, opacity: 0.42 },
  { left: "65%", size: 22, delay: 7.1, duration: 12, drift: -10, opacity: 0.28 },
  { left: "38%", size: 56, delay: 1.8, duration: 17, drift: 26, opacity: 0.14 },
] as const;

export function HomeHero() {
  const t = useMessages();

  return (
    <section className="relative -mt-20 flex h-[100svh] min-h-[620px] w-full flex-col items-center justify-center overflow-hidden bg-[var(--brand-ink)] pt-20 pb-16">
      <div className="absolute inset-0 z-[1]">
        <GLSLHills width="100%" height="100%" className="h-full w-full" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-emerald-900/40 via-transparent to-black/60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 z-[2] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
        {bubbles.map((bubble, i) => (
          <motion.span
            key={i}
            className="absolute bottom-[-10%] rounded-full border border-white/25 bg-gradient-to-br from-white/35 via-emerald-200/20 to-red-200/10 shadow-[inset_0_0_12px_rgba(255,255,255,0.35)] backdrop-blur-[1px]"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
              opacity: bubble.opacity,
            }}
            initial={{ y: 0, x: 0, scale: 0.6, opacity: 0 }}
            animate={{
              y: [0, -1100],
              x: [0, bubble.drift, -bubble.drift * 0.6, bubble.drift * 0.4],
              scale: [0.7, 1, 1.05, 0.85],
              opacity: [0, bubble.opacity, bubble.opacity, 0],
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.12, 0.75, 1],
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex max-w-5xl flex-col items-center px-margin-desktop text-center">
        <MotionDiv delay={0.05} variant="scaleIn">
          <Eyebrow tone="inverse" className="backdrop-blur-md">
            {t.home.heroEyebrow}
          </Eyebrow>
        </MotionDiv>

        <MotionDiv delay={0.12} variant="blurIn" className="mt-8">
          <h1 className="text-balance text-white">
            <span className="block text-4xl font-light tracking-tight text-white/85 sm:text-5xl md:text-6xl">
              {t.home.heroTitleLine1}
            </span>
            <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-emerald-100 to-red-200 bg-clip-text pb-2 text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
              {t.home.heroTitleLine2}
            </span>
          </h1>
        </MotionDiv>

        <MotionDiv delay={0.2}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {t.company.description}
          </p>
        </MotionDiv>

        <MotionDiv
          delay={0.3}
          className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <ButtonLink href="/contact" arrow>
            {t.home.heroCtaPrimary}
          </ButtonLink>
          <ButtonLink href="/work" variant="ghostInverse">
            {t.home.heroCtaSecondary}
          </ButtonLink>
        </MotionDiv>
      </div>

      <motion.a
        href="#trust"
        aria-label={t.home.trustStatsTitle}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-white/5 p-2 text-white/70 backdrop-blur-sm transition-colors hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="size-5" strokeWidth={1.75} />
      </motion.a>
    </section>
  );
}
