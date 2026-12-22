import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};


type Tag = "div" | "section" | "ul" | "li" | "article" | "ol" | "header";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  id?: string;
}

/**
 * Fade + 16px rise when scrolled into view, once. Same variants on server and client
 * (no hydration mismatch); MotionConfig reducedMotion="user" removes the movement.
 */
export function Reveal({ children, className, as = "div", delay = 0, id }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      id={id}
      className={className}
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers its RevealItem children. */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.09,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
  id?: string;
}) {
  const Comp = motion[as];
  return (
    <Comp
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={item}>
      {children}
    </Comp>
  );
}
