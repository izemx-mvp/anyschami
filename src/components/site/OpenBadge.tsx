import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

interface OpenBadgeProps {
  tone?: "light" | "dark" | "plain";
  className?: string;
  showDetail?: boolean;
}

/** Live "Ouvert maintenant" / "Fermé · ouvre à …" badge (Africa/Casablanca time). */
export function OpenBadge({ tone = "light", className, showDetail = false }: OpenBadgeProps) {
  const status = useOpenStatus();
  const open = status?.isOpen ?? false;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full text-sm font-semibold",
        tone === "light" && "bg-mint/70 px-3.5 py-1.5 text-primary",
        tone === "dark" &&
          "border border-white/25 bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-sm",
        tone === "plain" && "text-foreground",
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {open ? (
          <span className="absolute inset-0 animate-ping rounded-full bg-pulse opacity-70 motion-reduce:hidden" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex size-2.5 rounded-full",
            status === null
              ? "bg-current opacity-40"
              : open
                ? "bg-pulse"
                : "bg-[oklch(0.7_0.1_60)]",
          )}
        />
      </span>
      <span>
        {status === null ? "Horaires du cabinet" : status.label}
        {showDetail && status?.isOpen ? (
          <span className="font-medium opacity-75"> · {status.detail}</span>
        ) : null}
      </span>
    </span>
  );
}
