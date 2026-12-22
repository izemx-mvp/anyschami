import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  className?: string;
  /** "feature" = large bento card with text over the image. */
  variant?: "default" | "feature";
  index?: number;
}

export function ServiceCard({ service, className, variant = "default", index }: ServiceCardProps) {
  const Icon = service.icon;
  const num = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  if (variant === "feature") {
    return (
      <Link
        to="/soins/$slug"
        params={{ slug: service.slug }}
        className={cn(
          "group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white sm:p-8",
          className,
        )}
      >
        <img
          src={service.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.22_0.045_224/0.95)] via-[oklch(0.28_0.05_222/0.35)] to-transparent"
        />
        <div className="absolute top-6 right-6 left-6 flex items-center justify-between sm:top-8 sm:right-8 sm:left-8">
          <span className="glass-dark rounded-full px-3.5 py-1.5 text-xs font-bold text-white">
            {service.category}
          </span>
          {num ? (
            <span className="text-sm font-bold text-white/60 tabular-nums">{num}</span>
          ) : null}
        </div>
        <span className="flex size-12 items-center justify-center rounded-2xl bg-mint text-primary">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="mt-5 flex items-end justify-between gap-6">
          <div>
            <h3 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-[2rem]">
              {service.title}
            </h3>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/80">
              {service.short}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-transform duration-500 group-hover:rotate-45"
          >
            <ArrowUpRight className="size-6" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/soins/$slug"
      params={{ slug: service.slug }}
      className={cn(
        "group card-surface flex h-full flex-col rounded-[1.75rem] p-2.5 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.35rem]">
        <img
          src={service.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
        />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[0.7rem] font-bold text-primary backdrop-blur">
          {service.category}
        </span>
        <span className="absolute -bottom-5 left-4 flex size-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lift ring-4 ring-white">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3.5 pt-8 pb-3.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug font-bold tracking-tight text-foreground">
            {service.title}
          </h3>
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-mint/70 text-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white"
          >
            <ArrowUpRight className="size-4.5" />
          </span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {service.short}
        </p>
      </div>
    </Link>
  );
}
