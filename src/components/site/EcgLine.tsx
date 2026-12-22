import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

const BASE = 40;

/** One heartbeat (P wave, QRS spike, T wave) of width w starting at x. */
function beat(x: number, w: number): string {
  const p = (r: number) => +(x + r * w).toFixed(1);
  return [
    `L ${p(0.3)} ${BASE}`,
    `Q ${p(0.35)} ${BASE - 9} ${p(0.4)} ${BASE}`,
    `L ${p(0.46)} ${BASE}`,
    `L ${p(0.49)} ${BASE + 6}`,
    `L ${p(0.525)} ${BASE - 32}`,
    `L ${p(0.56)} ${BASE + 20}`,
    `L ${p(0.585)} ${BASE}`,
    `L ${p(0.66)} ${BASE}`,
    `Q ${p(0.72)} ${BASE - 14} ${p(0.78)} ${BASE}`,
    `L ${p(1)} ${BASE}`,
  ].join(" ");
}

function buildPath(width: number, beats: number, lead: number): string {
  const beatWidth = (width - lead * 2) / beats;
  let d = `M 0 ${BASE} L ${lead} ${BASE}`;
  for (let i = 0; i < beats; i++) d += " " + beat(lead + i * beatWidth, beatWidth);
  d += ` L ${width} ${BASE}`;
  return d;
}

interface EcgLineProps {
  className?: string;
  /** Number of heartbeats drawn across the line. */
  beats?: number;
  /** Seconds the drawing takes. */
  duration?: number;
  delay?: number;
  /** Draw on mount instead of when scrolled into view. */
  immediate?: boolean;
  strokeWidth?: number;
  /** Tailwind text color class; the stroke uses currentColor. */
  colorClassName?: string;
}

/** Signature ECG / heartbeat line that draws itself when it enters the viewport. */
export function EcgLine({
  className,
  beats = 3,
  duration = 2.4,
  delay = 0,
  immediate = false,
  strokeWidth = 1.5,
  colorClassName = "text-pulse",
}: EcgLineProps) {
  const reduce = useReducedMotion();
  const width = 1200;
  const d = buildPath(width, beats, 120);

  // Same initial state on server and client (no hydration mismatch); reduced motion = instant draw.
  const animateProps = immediate
      ? { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, margin: "0px 0px -10% 0px" },
        };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${width} 80`}
      preserveAspectRatio="none"
      className={cn("block h-10 w-full overflow-visible", colorClassName, className)}
    >
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        transition={{
          pathLength: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: [0.65, 0, 0.35, 1] },
          opacity: { duration: 0.2, delay },
        }}
        {...animateProps}
      />
    </svg>
  );
}
