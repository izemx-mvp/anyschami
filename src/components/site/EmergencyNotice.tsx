import { Phone, ShieldAlert } from "lucide-react";

import { cn } from "@/lib/utils";

export function EmergencyNotice({ className }: { className?: string }) {
  return (
    <aside
      role="note"
      aria-label="Urgences"
      className={cn(
        "card-surface flex flex-col gap-5 rounded-[1.75rem] p-5 sm:flex-row sm:items-center sm:p-6",
        className,
      )}
    >
      <div className="flex flex-1 items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
          <ShieldAlert className="size-5.5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-bold tracking-tight text-foreground">Urgence médicale</p>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
            Le cabinet ne prend pas en charge les urgences vitales. Appelez le SAMU ou les
            secours, ou rendez-vous aux urgences les plus proches.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <a
          href="tel:15"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-[oklch(0.33_0.06_220)]"
        >
          <Phone className="size-4" aria-hidden="true" />
          15 · SAMU
        </a>
        <a
          href="tel:141"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-mint px-5 text-sm font-bold text-primary transition-colors hover:bg-[oklch(0.87_0.04_174.5)]"
        >
          <Phone className="size-4" aria-hidden="true" />
          141
        </a>
      </div>
    </aside>
  );
}
