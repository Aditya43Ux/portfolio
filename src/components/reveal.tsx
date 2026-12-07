"use client";

import { m, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Vertical distance in px the element travels while fading in. */
  y?: number;
  as?: "div" | "li" | "section" | "header" | "p";
};

/** Fades and lifts its content into view once, when it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Component>
  );
}

/** Masks a line of text and slides it up — used for large headings. */
export function LineReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}) {
  const motionProps = immediate
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <m.span
        className="block will-change-transform"
        initial={{ y: "105%" }}
        {...motionProps}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </m.span>
    </span>
  );
}

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** A list whose items appear one after another. */
export function StaggerList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.ul
      className={className}
      variants={listVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </m.ul>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.li className={className} variants={itemVariants}>
      {children}
    </m.li>
  );
}

/** Highlighter stroke that sweeps in behind its text when scrolled into view. */
export function MarkerReveal({
  children,
  className,
  delay = 0.35,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.span
      className={`marker ${className ?? ""}`}
      initial={{ backgroundSize: "0% 46%" }}
      whileInView={{ backgroundSize: "100% 46%" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.span>
  );
}
