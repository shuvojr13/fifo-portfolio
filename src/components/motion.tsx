"use client";

import {
  motion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0 },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0 },
};

const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 16 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0 },
};

const variantMap = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft,
  slideRight,
  blurIn,
} as const;

type MotionVariant = keyof typeof variantMap;

type MotionBaseProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  variant?: MotionVariant;
};

type MotionDivProps = MotionBaseProps &
  Omit<HTMLMotionProps<"div">, "children" | "className">;

type MotionSectionProps = MotionBaseProps &
  Omit<HTMLMotionProps<"section">, "children" | "className">;

function getTransition(delay: number, duration: number) {
  return { duration, ease, delay };
}

export function MotionDiv({
  children,
  className,
  delay = 0,
  duration = 0.6,
  amount = 0.2,
  once = true,
  variant = "fadeUp",
  ...props
}: MotionDivProps) {
  return (
    <motion.div
      className={className}
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={getTransition(delay, duration)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionSection({
  children,
  className,
  delay = 0,
  duration = 0.55,
  amount = 0.12,
  once = true,
  variant = "fadeIn",
  ...props
}: MotionSectionProps) {
  return (
    <motion.section
      className={className}
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={getTransition(delay, duration)}
      {...props}
    >
      {children}
    </motion.section>
  );
}

/** Stagger children when they enter the viewport */
export function MotionStagger({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  amount = 0.12,
  once = true,
  ...props
}: MotionDivProps & { stagger?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionItem({
  children,
  className,
  hover = true,
  ...props
}: Omit<MotionDivProps, "delay" | "duration" | "amount" | "once" | "variant"> & {
  hover?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      transition={{ duration: 0.55, ease }}
      whileHover={
        hover
          ? { y: -6, transition: { duration: 0.28, ease } }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Soft continuous float for decorative icons / showcases */
export function MotionFloat({
  children,
  className,
  amplitude = 10,
  duration = 4,
}: {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
