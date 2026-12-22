import { GraduationCap } from "lucide-react";

import logoIcon from "@/assets/logo-icon.png";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

import { EcgLine } from "./EcgLine";

// Drop a portrait at src/assets/doctor.jpg and it will be used automatically.
const portraits = import.meta.glob<string>("/src/assets/doctor.jpg", {
  eager: true,
  import: "default",
});
const doctorPhoto: string | undefined = Object.values(portraits)[0];

/** Portrait slot: the doctor's photo when provided, otherwise the logo mark on a teal card. */
export function DoctorCard({
  className,
  showLabel = true,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const label = showLabel ? (
    <div className="absolute right-4 bg-white/95 shadow-lift backdrop-blur bottom-4 left-4 flex items-center gap-3 rounded-[1.25rem] p-3.5 sm:right-5 sm:bottom-5 sm:left-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
        <GraduationCap className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold text-foreground">{site.doctorName}</p>
        <p className="truncate text-xs text-muted-foreground">{site.degree} · Casablanca</p>
      </div>
    </div>
  ) : null;

  if (doctorPhoto) {
    return (
      <div className={cn("relative overflow-hidden rounded-[2rem] bg-primary", className)}>
        <img
          src={doctorPhoto}
          alt={`Portrait du ${site.doctorName}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        {label}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "teal-surface relative isolate flex items-center justify-center overflow-hidden rounded-[2rem]",
        className,
      )}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20 invert" />
      <div aria-hidden="true" className="absolute inset-x-0 top-[38%] -z-10 opacity-50">
        <EcgLine beats={2} className="h-16" />
      </div>
      <div className="relative -mt-10 flex aspect-square w-[44%] items-center justify-center rounded-full bg-white shadow-[0_30px_60px_-25px_oklch(0_0_0/0.55)] ring-[10px] ring-white/10">
        <img src={logoIcon} alt={site.name} loading="lazy" className="w-[62%]" />
      </div>
      {label}
    </div>
  );
}
