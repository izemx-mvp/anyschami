import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";

import logoWhite from "@/assets/logo-white.png";
import { EcgLine } from "@/components/site/EcgLine";
import { HoursTable } from "@/components/site/HoursTable";
import { OpenBadge } from "@/components/site/OpenBadge";
import { directionsLink, mapEmbedUrl, mapLink, navItems, site, whatsappLink } from "@/config/site";
import { services } from "@/data/services";

const linkCls =
  "group inline-flex min-h-9 items-center gap-1.5 text-[0.95rem] text-white/70 transition-colors hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">
      <div className="on-dark teal-surface relative isolate overflow-hidden rounded-[2rem] text-white sm:rounded-[2.5rem]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 opacity-50">
          <EcgLine beats={7} duration={3.6} className="h-14" />
        </div>

        <div className="container-site pt-20 sm:pt-24">
          {/* Top row */}
          <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <img src={logoWhite} alt={site.name} loading="lazy" className="h-11 w-auto" />
              <p className="mt-7 text-[1.65rem] leading-tight font-bold tracking-tight sm:text-3xl">
                Une médecine de proximité, attentive et à votre écoute, à Mohammedia.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-6 font-bold text-primary transition-colors hover:bg-mint"
              >
                <MessageCircle className="size-4.5" aria-hidden="true" />
                Prendre rendez-vous
                <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4.5" aria-hidden="true" />
                </span>
              </a>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex min-h-13 items-center gap-2 rounded-full border border-white/25 px-6 font-bold transition-colors hover:bg-white/10"
              >
                <Phone className="size-4.5" aria-hidden="true" />
                {site.phones[0].display}
              </a>
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[0.8fr_1fr_1.1fr_1.35fr] lg:gap-10">
            <nav aria-label="Navigation du pied de page">
              <h2 className="text-xs font-extrabold tracking-[0.2em] text-mint uppercase">
                Navigation
              </h2>
              <ul className="mt-5 space-y-0.5">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={linkCls}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Soins">
              <h2 className="text-xs font-extrabold tracking-[0.2em] text-mint uppercase">Soins</h2>
              <ul className="mt-5 space-y-0.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to="/soins/$slug" params={{ slug: s.slug }} className={linkCls}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-xs font-extrabold tracking-[0.2em] text-mint uppercase">
                Contact
              </h2>
              <ul className="mt-5 space-y-4 text-[0.95rem]">
                <li>
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-3 text-white/75 transition-colors hover:text-white"
                  >
                    <MapPin className="mt-0.5 size-4.5 shrink-0 text-mint" aria-hidden="true" />
                    <span>
                      {site.address.street}
                      <br />
                      {site.address.unit}
                      <br />
                      {site.address.postalCode} {site.address.city}
                    </span>
                  </a>
                </li>
                {site.phones.map((p) => (
                  <li key={p.raw}>
                    <a
                      href={`tel:${p.tel}`}
                      className="flex items-center gap-3 font-semibold tabular-nums transition-colors hover:text-mint"
                    >
                      <Phone className="size-4.5 shrink-0 text-mint" aria-hidden="true" />
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-semibold transition-colors hover:text-mint"
                  >
                    <MessageCircle className="size-4.5 shrink-0 text-mint" aria-hidden="true" />
                    WhatsApp · {site.whatsapp.display}
                  </a>
                </li>
              </ul>
              <OpenBadge tone="dark" className="mt-6 text-xs" />
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-xs font-extrabold tracking-[0.2em] text-mint uppercase">
                Horaires & accès
              </h2>
              <HoursTable tone="dark" className="-mx-4" />
              <a
                href={directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mt-1 block h-36 overflow-hidden rounded-[1.25rem] ring-1 ring-white/15"
                aria-label="Itinéraire vers le cabinet sur Google Maps (nouvel onglet)"
              >
                <iframe
                  title="Aperçu du plan d'accès"
                  src={mapEmbedUrl}
                  loading="lazy"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale transition-[filter] duration-700 group-hover:grayscale-0"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-primary shadow-soft">
                  Itinéraire
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
          <p className="-mb-[0.18em] text-center text-[15vw] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap text-white/[0.06]">
            Dr Anys Chami
          </p>
        </div>

        <div className="border-t border-white/10">
          <div className="container-site flex flex-col gap-4 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">
              Les informations de ce site ne remplacent pas une consultation médicale.
            </p>
            <div className="flex items-center gap-4">
              <p>
                © {year} {site.name}
              </p>
              <a
                href="#contenu"
                aria-label="Revenir en haut de la page"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ArrowUp className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
