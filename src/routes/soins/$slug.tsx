import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Info,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";

import { CTABand } from "@/components/site/CTABand";
import { EcgLine } from "@/components/site/EcgLine";
import { EmergencyNotice } from "@/components/site/EmergencyNotice";
import { FaqList } from "@/components/site/FaqList";
import { OpenBadge } from "@/components/site/OpenBadge";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";
import { ServiceCard } from "@/components/site/ServiceCard";
import { site, whatsappLink } from "@/config/site";
import { getService, relatedServices, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/soins/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const service = loaderData ? getService(loaderData.slug) : undefined;
    if (!service) {
      return { meta: [{ title: "Soin introuvable – Cabinet Dr Anys Chami" }] };
    }
    return {
      meta: [
        { title: `${service.title} à Mohammedia – Cabinet Dr Anys Chami` },
        { name: "description", content: service.short },
      ],
    };
  },
  component: ServicePage,
});

const EASE = [0.22, 1, 0.36, 1] as const;

/** Highlights the section currently in view (for the sticky side navigation). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");
  useEffect(() => {
    const ids = key.split("|");
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [key]);
  return active;
}

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug) as Service;
  const reduce = useReducedMotion();
  const Icon = service.icon;
  const rise = (delay: number) =>
    ({
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: reduce ? 0 : 0.8, delay, ease: EASE },
        });

  const sections = [
    { id: "en-quoi-ca-consiste", title: "En quoi ça consiste", kind: "text", items: service.sections.enQuoiCaConsiste },
    { id: "pour-qui", title: "Pour qui", kind: "list", items: service.sections.pourQui },
    { id: "deroulement", title: "Déroulement", kind: "steps", items: service.sections.deroulement },
    { id: "comment-se-preparer", title: "Comment se préparer", kind: "list", items: service.sections.preparation },
  ] as const;
  const navIds = [...sections.map((s) => s.id), "questions"];
  const active = useActiveSection(navIds);

  const waMessage = `Bonjour, je souhaite prendre rendez-vous au Cabinet du Dr Anys Chami (${service.title}).`;
  const phone = site.phones[0];

  return (
    <>
      {/* Split hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
        <div
          aria-hidden="true"
          className="absolute -top-40 left-[-10%] -z-10 size-[40rem] rounded-full bg-[radial-gradient(circle,oklch(0.91_0.029_174.5/0.8),transparent_65%)]"
        />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <motion.nav {...rise(0)} aria-label="Fil d'Ariane">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
                <li>
                  <Link to="/" className="rounded-full bg-white px-3.5 py-1.5 text-foreground/70 hairline hover:text-primary">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link to="/soins" className="rounded-full bg-white px-3.5 py-1.5 text-foreground/70 hairline hover:text-primary">
                    Soins
                  </Link>
                </li>
                <li>
                  <span aria-current="page" className="rounded-full bg-primary px-3.5 py-1.5 text-white">
                    {service.title}
                  </span>
                </li>
              </ol>
            </motion.nav>

            <motion.div {...rise(0.06)} className="mt-10 flex items-center gap-3">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lift">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="eyebrow">{service.category}</span>
            </motion.div>
            <motion.h1
              {...rise(0.12)}
              className="mt-7 text-[2.7rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.6rem]"
            >
              {service.title}
            </motion.h1>
            <motion.p {...rise(0.2)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {service.short}
            </motion.p>
            <motion.div {...rise(0.28)} className="mt-10 flex flex-wrap gap-3">
              <a
                href={whatsappLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-primary py-2 pr-2 pl-7 font-bold text-white shadow-[0_18px_40px_-16px_oklch(0.387_0.064_220.1/0.9)] transition-colors hover:bg-[oklch(0.33_0.06_220)]"
              >
                Prendre rendez-vous
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-primary transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </a>
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex min-h-14 items-center gap-2 rounded-full px-6 font-bold text-primary ring-1 ring-primary/20 transition-colors hover:bg-primary/5"
              >
                <Phone className="size-4.5" aria-hidden="true" />
                {phone.display}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2.5rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2.5rem)" }}
            transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.1, ease: [0.65, 0, 0.35, 1] }}
            className="relative mx-auto aspect-[4/4.6] w-full max-w-lg overflow-hidden rounded-[2.5rem] shadow-lift lg:max-w-none"
          >
            <img
              src={service.image}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[oklch(0.24_0.045_224/0.6)] to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-6 opacity-80">
              <EcgLine immediate beats={3} delay={1} colorClassName="text-mint" className="h-12" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="container-site pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr_19rem] lg:gap-10 xl:grid-cols-[16rem_1fr_20rem]">
          {/* Side nav */}
          <nav aria-label="Sommaire" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
            <p className="text-xs font-extrabold tracking-[0.16em] text-muted-foreground uppercase">
              Sur cette page
            </p>
            <ul className="mt-5 space-y-1 border-l border-primary/10">
              {[...sections.map((s) => ({ id: s.id, title: s.title })), { id: "questions", title: "Questions fréquentes" }].map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={cn(
                      "-ml-px block border-l-2 py-2 pl-4 text-sm font-semibold transition-colors",
                      active === s.id
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/soins"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Tous les soins
            </Link>
          </nav>

          {/* Main */}
          <div className="min-w-0 space-y-4">
            {service.notice ? (
              <Reveal className="flex items-start gap-4 rounded-[1.75rem] bg-mint/60 p-6 sm:p-7">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <Info className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-extrabold tracking-tight text-primary">À savoir</p>
                  <p className="mt-1 leading-relaxed text-foreground">{service.notice}</p>
                </div>
              </Reveal>
            ) : null}

            {sections.map((sec, si) => (
              <Reveal key={sec.id} id={sec.id} as="section" className="card-surface scroll-mt-32 rounded-[2rem] p-7 sm:p-10">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-extrabold text-pulse tabular-nums">
                    {String(si + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.9rem]">
                    {sec.title}
                  </h2>
                </div>
                {sec.kind === "text" ? (
                  <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.8] text-foreground/80">
                    {sec.items.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                ) : sec.kind === "steps" ? (
                  <ol className="mt-7 grid gap-3">
                    {sec.items.map((it, i) => (
                      <li key={it} className="flex gap-4 rounded-[1.25rem] bg-sand p-5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed text-foreground/85">{it}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-6 grid gap-2.5">
                    {sec.items.map((it) => (
                      <li key={it} className="flex items-start gap-3.5 rounded-[1.1rem] px-1 py-1.5">
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        <span className="leading-relaxed text-foreground/85">{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            <section id="questions" aria-labelledby="questions-title" className="scroll-mt-32 pt-6">
              <h2 id="questions-title" className="mb-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.9rem]">
                Questions fréquentes
              </h2>
              <FaqList items={service.faq} />
            </section>

            <EmergencyNotice className="mt-6" />
          </div>

          {/* Booking card */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="on-dark teal-surface rounded-[2rem] p-6 text-white sm:p-7">
              <OpenBadge tone="dark" className="text-xs" />
              <p className="mt-6 text-2xl leading-tight font-extrabold tracking-tight">
                Prendre rendez-vous
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{service.title}</p>
              <div className="mt-6 grid gap-2.5">
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white font-bold text-primary transition-colors hover:bg-mint"
                >
                  <MessageCircle className="size-4.5" aria-hidden="true" />
                  WhatsApp
                </a>
                {site.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:${p.tel}`}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-bold ring-1 ring-white/25 transition-colors hover:bg-white/10"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
              </div>
              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/60">
                {site.address.street}, {site.address.unit}, {site.address.city}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="px-2.5 sm:px-3">
        <div className="rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-24">
          <div className="container-site">
            <SectionTitle
              id="related-title"
              eyebrow="À découvrir aussi"
              title="Autres soins du cabinet"
              aside={
                <Link
                  to="/soins"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold text-primary ring-1 ring-primary/20 hover:bg-primary/5"
                >
                  Tous les soins
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />
            <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices(service.slug, 3).map((s) => (
                <RevealItem key={s.slug}>
                  <ServiceCard service={s} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
