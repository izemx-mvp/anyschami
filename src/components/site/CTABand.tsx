import { ArrowUpRight, Phone } from "lucide-react";

import heroImg from "@/assets/images/hero.jpg";
import { site, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

import { btn } from "./button-styles";
import { EcgLine } from "./EcgLine";
import { OpenBadge } from "./OpenBadge";
import { Reveal } from "./Reveal";

interface CTABandProps {
  title?: string;
  text?: string;
  className?: string;
}

export function CTABand({
  title = "Besoin d'une consultation ?",
  text = "Écrivez au cabinet sur WhatsApp ou appelez directement : un créneau vous est proposé selon les disponibilités.",
  className,
}: CTABandProps) {
  const [p1, p2] = site.phones;
  return (
    <section className={cn("container-site py-20 sm:py-28", className)} aria-labelledby="cta-title">
      <Reveal className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-primary px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
        <img
          src={heroImg}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-xl"
        />
        <div aria-hidden="true" className="teal-surface absolute inset-0 -z-10 opacity-[0.93]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-6 -z-10 opacity-40">
          <EcgLine beats={6} duration={3.2} className="h-16" />
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <OpenBadge tone="dark" showDetail />
            <h2
              id="cta-title"
              className="mt-7 text-[2.3rem] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-6xl"
            >
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {text}
            </p>
          </div>
          <div className="grid gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[1.5rem] bg-white p-2 pl-6 text-primary transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              <span>
                <span className="block text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  WhatsApp
                </span>
                <span className="block text-lg font-extrabold tracking-tight">
                  Prendre rendez-vous
                </span>
              </span>
              <span className="flex size-14 items-center justify-center rounded-[1.1rem] bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-6" aria-hidden="true" />
              </span>
            </a>
            <div className="grid grid-cols-2 gap-3">
              {[p1, p2].map((p) =>
                p ? (
                  <a
                    key={p.raw}
                    href={`tel:${p.tel}`}
                    className={cn(btn({ variant: "outlineLight", size: "lg" }), "rounded-[1.25rem] px-4")}
                  >
                    <Phone aria-hidden="true" />
                    {p.display}
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
