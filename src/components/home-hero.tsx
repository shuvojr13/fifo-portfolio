"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { GLSLHills } from "@/components/ui/glsl-hills";
import { MotionDiv } from "@/components/motion";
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
    <section className="relative -mt-20 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-black">
      <GLSLHills
        width="100%"
        height="100%"
        className="absolute inset-0 z-[1] h-full w-full"
      />

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#1e3a8a]/35 via-transparent to-black/50" />

      {/* Floating bubbles */}
      <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
        {bubbles.map((bubble, i) => (
          <motion.span
            key={i}
            className="absolute bottom-[-10%] rounded-full border border-white/25 bg-gradient-to-br from-white/35 via-sky-200/20 to-violet-300/15 shadow-[inset_0_0_12px_rgba(255,255,255,0.35)] backdrop-blur-[1px]"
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

      <div className="pointer-events-none absolute z-10 mx-auto flex max-w-5xl flex-col items-center px-margin-desktop text-center">
        <MotionDiv
          delay={0.05}
          variant="scaleIn"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 shadow-lg backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
          <span className="text-label-sm font-medium tracking-widest text-white/80 uppercase">
            {t.home.heroEyebrow}
          </span>
        </MotionDiv>

        <MotionDiv delay={0.12} variant="blurIn" className="space-y-4">
          <h1 className="text-balance text-white">
            <span className="block bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text text-4xl font-thin tracking-tight text-transparent italic sm:text-5xl md:text-6xl">
              {t.home.heroTitleLine1}
            </span>
            <span className="mt-2 block text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              {t.home.heroTitleLine2}
            </span>
          </h1>
        </MotionDiv>

        <MotionDiv delay={0.2}>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {t.company.description}
          </p>
        </MotionDiv>

        <MotionDiv
          delay={0.3}
          className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-7 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-[1.03]"
          >
            {t.home.heroCtaPrimary}
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </Link>
          <Link
            href="/work"
            className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-7 text-sm font-medium text-white/95 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            {t.home.heroCtaSecondary}
          </Link>
        </MotionDiv>
      </div>
    </section>
  );
}
