import { ArrowUpRight, MapPin, Navigation } from "lucide-react";

import logoIcon from "@/assets/logo-icon.png";
import { directionsLink, mapEmbedUrl, mapLink, site } from "@/config/site";
import { cn } from "@/lib/utils";

import { OpenBadge } from "./OpenBadge";

interface MapEmbedProps {
  className?: string;
  /** Show the floating info card over the map. */
  withCard?: boolean;
}

/** Google Maps embed (no API key) with a soft teal tint and an optional floating info card. */
export function MapEmbed({ className, withCard = true }: MapEmbedProps) {
  return (
    <div
      className={cn(
        "group relative isolate min-h-[22rem] overflow-hidden rounded-[2rem] bg-mint/60 hairline",
        className,
      )}
    >
      <iframe
        title={`Plan d'accès au ${site.name}, ${site.address.oneLine}`}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 -z-10 h-full w-full border-0 grayscale-[55%] transition-[filter] duration-700 group-hover:grayscale-0"
        allowFullScreen
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-primary/10 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
      />

      {withCard ? (
        <div className="glass-card absolute right-3 bottom-3 left-3 rounded-[1.5rem] p-4 sm:right-auto sm:bottom-5 sm:left-5 sm:w-[22rem] sm:p-5">
          <div className="flex items-start gap-3.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">
              <img src={logoIcon} alt="" className="size-8 object-contain" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-foreground">{site.name}</p>
              <p className="mt-1 flex items-start gap-1.5 text-sm leading-snug text-muted-foreground">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {site.address.street}, {site.address.unit}, {site.address.city}
                </span>
              </p>
            </div>
          </div>
          <OpenBadge className="mt-4 text-xs" />
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={directionsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[oklch(0.33_0.06_220)]"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Itinéraire
            </a>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-primary ring-1 ring-primary/15 transition-colors hover:bg-mint"
            >
              Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
