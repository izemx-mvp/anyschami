import { Link, type LinkProps } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, House } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { EcgLine } from "./EcgLine";

export interface Crumb {
  label: string;
  to?: LinkProps["to"];
}

interface PageHeaderProps {
  image: string;
  imageAlt?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  className?: string;
  imagePosition?: string;
}

/** Inset, rounded page hero with parallax image, breadcrumb pills and ECG edge. */
export function PageHeader({
  image,
  imageAlt = "",
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
  imagePosition = "center",
}: PageHeaderProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1.08 : 1.18]);

  const rise = (delay: number) =>
    ({
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: reduce ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        });

  return (
    <div className="px-2.5 pt-2.5 sm:px-3 sm:pt-3">
      <header
        ref={ref}
        className={cn(
          "on-dark relative isolate overflow-hidden rounded-[2rem] bg-primary text-white sm:rounded-[2.5rem]",
          className,
        )}
      >
        <motion.img
          src={image}
          alt={imageAlt}
          decoding="async"
          style={{ y, scale, objectPosition: imagePosition }}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,oklch(0.24_0.045_224/0.95)_0%,oklch(0.3_0.06_222/0.82)_42%,oklch(0.387_0.064_220.1/0.25)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[oklch(0.24_0.045_224/0.7)] to-transparent"
        />

        <div className="container-site flex min-h-[30rem] flex-col justify-end pt-36 pb-20 sm:min-h-[34rem] sm:pt-44 sm:pb-24">
          <motion.nav {...rise(0)} aria-label="Fil d'Ariane">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 ? (
                    <ChevronRight className="size-3.5 text-white/45" aria-hidden="true" />
                  ) : null}
                  {c.to && i < crumbs.length - 1 ? (
                    <Link
                      to={c.to}
                      className="glass-dark inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 font-medium text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                    >
                      {i === 0 ? <House className="size-3.5" aria-hidden="true" /> : null}
                      {c.label}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className="inline-flex min-h-9 items-center rounded-full bg-white px-3.5 font-semibold text-primary"
                    >
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>

          <div className="mt-10 max-w-3xl">
            {eyebrow ? (
              <motion.span {...rise(0.06)} className="eyebrow eyebrow-dark">
                {eyebrow}
              </motion.span>
            ) : null}
            <motion.h1
              {...rise(0.12)}
              className="mt-6 text-[2.6rem] leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-[4.75rem]"
            >
              {title}
            </motion.h1>
            {description ? (
              <motion.p
                {...rise(0.2)}
                className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {description}
              </motion.p>
            ) : null}
            {children ? (
              <motion.div {...rise(0.28)} className="mt-9 flex flex-wrap items-center gap-3">
                {children}
              </motion.div>
            ) : null}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 opacity-70">
          <EcgLine immediate beats={5} delay={0.4} duration={3} className="h-12" />
        </div>
      </header>
    </div>
  );
}
