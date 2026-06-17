"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href: string;
};

export function MagneticButton({
  children,
  className,
  href,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 });

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={cn(
        "aa-focus inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--aa-red)] px-6 text-base font-black text-white shadow-[0_20px_44px_rgba(226,38,48,0.35)] transition hover:bg-[var(--aa-red-dark)]",
        className,
      )}
      href={href}
      onMouseLeave={reset}
      onMouseMove={handleMove}
      style={{ x, y }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
