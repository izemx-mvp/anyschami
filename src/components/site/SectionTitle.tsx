import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "dark";
  className?: string;
  as?: "h1" | "h2";
  id?: string;
  /** Optional element rendered on the right (desktop) — e.g. a "Voir tout" button. */
  aside?: ReactNode;
}

/** Text highlighted with a hand-drawn pulse stroke underneath. */
export function Highlight({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-block whitespace-nowrap text-primary", className)}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.18em] left-0 z-0 h-[0.42em] w-full text-pulse/70"
      >
        <path
          d="M2 14 C 60 4, 120 4, 150 11 S 250 18, 298 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className,
  as: Heading = "h2",
  id,
  aside,
}: SectionTitleProps) {
  const dark = tone === "dark";
  const content = (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <span className={cn("eyebrow", dark && "eyebrow-dark")}>{eyebrow}</span>
      <Heading
        id={id}
        className={cn(
          "mt-6 text-[2.15rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-[2.9rem] lg:text-[3.5rem]",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-relaxed sm:text-[1.08rem]",
            align === "center" && "mx-auto",
            dark ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );

  if (!aside) return <div className={className}>{content}</div>;
  return (
    <div
      className={cn(
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      {content}
      <Reveal delay={0.1} className="shrink-0">
        {aside}
      </Reveal>
    </div>
  );
}
