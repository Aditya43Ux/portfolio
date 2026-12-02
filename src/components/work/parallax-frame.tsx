"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Gently shifts its content against the scroll direction — the "subtle image movement". */
export function ParallaxFrame({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [28, -28]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.04, 1, 1.04]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <m.div style={{ y, scale }} className="will-change-transform">
        {children}
      </m.div>
    </div>
  );
}
