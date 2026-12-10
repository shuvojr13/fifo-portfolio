"use client";

import { cn } from "cn";
import type { CSSProperties, ReactNode } from "react";

export function LogoMarquee({
  items,
  duration = 32,
  reverse = false,
  className,
  renderItem,
}: {
  items: readonly string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  renderItem?: (item: string, index: number) => ReactNode;
}) {
  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "marquee-pause relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
    >
      <div
        className="animate-marquee flex w-max items-center gap-4"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as CSSProperties
        }
      >
        {loop.map((item, i) => (
          <div key={`${item}-${i}`} aria-hidden={i >= items.length}>
            {renderItem ? (
              renderItem(item, i % items.length)
            ) : (
              <span className="text-on-surface/80 bg-surface-container-lowest inline-flex h-14 items-center rounded-2xl px-6 text-base font-semibold tracking-tight whitespace-nowrap ring-1 ring-outline-variant/40 dark:ring-white/10">
                {item}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
