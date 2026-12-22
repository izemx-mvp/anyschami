import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  Clock,
  Droplet,
  Gauge,
  GraduationCap,
  HeartPulse,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Scale,
  ScanHeart,
  Stethoscope,
} from "lucide-react";
import { useRef } from "react";

import approcheEcoute from "@/assets/images/approche-ecoute.jpg";
import approcheExamens from "@/assets/images/approche-examens.jpg";
import approchePrevention from "@/assets/images/approche-prevention.jpg";
import heroImg from "@/assets/images/hero.jpg";
import suiviChronique from "@/assets/images/suivi-chronique.jpg";
import { btn } from "@/components/site/button-styles";
import { CTABand } from "@/components/site/CTABand";
import { DoctorCard } from "@/components/site/DoctorCard";
import { EcgLine } from "@/components/site/EcgLine";
import { FaqList } from "@/components/site/FaqList";
import { HoursTable } from "@/components/site/HoursTable";
import { MapEmbed } from "@/components/site/MapEmbed";
import { OpenBadge } from "@/components/site/OpenBadge";
import { PostCard } from "@/components/site/PostCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { Highlight, SectionTitle } from "@/components/site/SectionTitle";
import { ServiceCard } from "@/components/site/ServiceCard";
import { directionsLink, hoursRows, mapLink, site, whatsappLink } from "@/config/site";
import { faq } from "@/data/faq";
import { sortedPosts } from "@/data/posts";
import { services } from "@/data/services";
import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cabinet Dr Anys Chami – Médecin généraliste à Mohammedia" },
      {
        name: "description",
        content:
          "Médecine générale à Mohammedia : consultation, échographie et ECG au cabinet, suivi du diabète, de l'hypertension, du poids et de la grossesse. Rendez-vous par téléphone ou WhatsApp.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <QuickAccess />
      <ServicesMarquee />
      <ServicesSection />
      <ApproachSection />
      <ChronicSection />
      <AboutTeaser />
      <StepsSection />
      <LatestPosts />
      <FaqSection />
      <LocationSection />
      <CTABand />
    </>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

function useRise() {
  const reduce = useReducedMotion();
  return (delay: number) =>
    ({
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: reduce ? 0 : 0.9, delay, ease: EASE },
        });
}

function TodayLine() {
  const status = useOpenStatus();
  if (!status) return <>Lundi – Samedi</>;
  const row = hoursRows().find((r) => r.days.includes(status.today));
  return <>Aujourd'hui · {row?.value ?? "Fermé"}</>;
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

const heroChips = [
  { label: "Échographie", icon: ScanHeart, className: "top-[12%] -left-4 sm:-left-8", delay: 0.9, float: "float-slow" },
  { label: "ECG au cabinet", icon: Activity, className: "top-[34%] -right-3 sm:-right-6", delay: 1.05, float: "float-slower" },
  { label: "Suivi diabète & tension", icon: Droplet, className: "top-[44%] -left-4 sm:-left-10", delay: 1.2, float: "float-slow" },
];

function Hero() {
  const reduce = useReducedMotion();
  const rise = useRise();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const phone = site.phones[0];

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-32 lg:pt-40 lg:pb-32"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(circle,oklch(0.91_0.029_174.5/0.9),transparent_65%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 opacity-40">
        <EcgLine immediate beats={5} delay={0.5} duration={3.4} className="h-16" />
      </div>

      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
        <div>
          <motion.span {...rise(0)} className="eyebrow">
            Médecine générale · Mohammedia
          </motion.span>
          <motion.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-7 text-[2.9rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-foreground sm:text-[4.1rem] xl:text-[5.1rem]"
          >
            Une médecine de proximité, attentive et <Highlight>à votre écoute</Highlight>
          </motion.h1>
          <motion.p
            {...rise(0.16)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Le cabinet du {site.doctorName} vous accueille à Mohammedia pour vos consultations de
            médecine générale, certains examens réalisés sur place et le suivi de votre santé dans
            la durée.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-primary py-2 pr-2 pl-7 text-base font-bold text-white shadow-[0_18px_40px_-16px_oklch(0.387_0.064_220.1/0.9)] transition-colors hover:bg-[oklch(0.33_0.06_220)]"
            >
              Prendre rendez-vous
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-primary transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
            </a>
            <a href={`tel:${phone.tel}`} className={btn({ variant: "outline", size: "lg" })}>
              <Phone aria-hidden="true" />
              {phone.display}
            </a>
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-primary/10 border-t border-primary/10 pt-6"
          >
            {[
              { icon: Stethoscope, label: "Médecine", sub: "générale" },
              { icon: HeartPulse, label: "Écho & ECG", sub: "au cabinet" },
              { icon: CalendarDays, label: "Lundi", sub: "au samedi" },
            ].map(({ icon: Icon, label, sub }) => (
              <li key={label} className="flex flex-col gap-2 px-3 first:pl-0 sm:flex-row sm:items-center sm:gap-3 sm:px-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint/70 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-bold text-foreground">{label}</span>
                  <span className="text-muted-foreground">{sub}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2.5rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2.5rem)" }}
            transition={{ duration: reduce ? 0 : 1.3, delay: reduce ? 0 : 0.15, ease: [0.65, 0, 0.35, 1] }}
            className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] bg-primary shadow-lift sm:aspect-[5/5.4] sm:rounded-[2.5rem]"
          >
            <motion.img
              src={heroImg}
              alt="Salle de consultation moderne et lumineuse"
              fetchPriority="high"
              decoding="async"
              style={{ y: imgY }}
              className="absolute inset-0 h-[112%] w-full object-cover object-[82%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[oklch(0.24_0.045_224/0.55)] via-transparent to-transparent"
            />
          </motion.div>

          {heroChips.map(({ label, icon: Icon, className, delay, float }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay, ease: EASE }}
              className={cn("absolute hidden sm:block", className)}
            >
              <span
                className={cn(
                  "glass-card inline-flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-sm font-bold text-primary",
                  float,
                )}
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {label}
              </span>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="glass-card absolute right-4 bottom-4 left-4 rounded-[1.5rem] p-4 sm:right-auto sm:bottom-6 sm:left-6 sm:w-80 sm:p-5"
          >
            <OpenBadge className="text-xs" />
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              <TodayLine />
            </p>
            <p className="mt-1.5 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {site.address.street}, {site.address.city}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Quick access                                                     */
/* ------------------------------------------------------------------ */

function QuickAccess() {
  const [p1, p2] = site.phones;
  const cards = [
    {
      key: "horaires",
      icon: Clock,
      label: "Horaires",
      value: <TodayLine />,
      sub: <OpenBadge tone="plain" className="text-xs" />,
      href: "/infos-pratiques#horaires",
      internal: true,
    },
    {
      key: "adresse",
      icon: MapPin,
      label: "Adresse",
      value: site.address.street,
      sub: `${site.address.unit} · ${site.address.city}`,
      href: mapLink,
    },
    {
      key: "telephone",
      icon: Phone,
      label: "Téléphone",
      value: p1.display,
      sub: `ou ${p2.display}`,
      href: `tel:${p1.tel}`,
    },
  ];

  return (
    <section aria-label="Accès rapide" className="container-site">
      <RevealGroup className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(({ key, icon: Icon, label, value, sub, href, internal }) => {
          const inner = (
            <>
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-mint/70 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon className="size-5.5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-5 text-primary/40 transition-all duration-300 group-hover:rotate-45 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 text-[0.68rem] font-extrabold tracking-[0.16em] text-muted-foreground uppercase sm:mt-8 sm:text-xs">
                {label}
              </p>
              <p className="mt-1.5 text-[0.92rem] leading-snug font-bold tracking-tight text-foreground sm:text-[1.05rem]">
                {value}
              </p>
              <div className="mt-1 text-sm text-muted-foreground">{sub}</div>
            </>
          );
          const cls =
            "group card-surface flex h-full flex-col rounded-[1.5rem] p-4 transition-[transform,box-shadow] sm:rounded-[1.75rem] sm:p-6 duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0";
          return (
            <RevealItem key={key}>
              {internal ? (
                <Link to="/infos-pratiques" hash="horaires" className={cls}>
                  {inner}
                </Link>
              ) : (
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cls}
                >
                  {inner}
                </a>
              )}
            </RevealItem>
          );
        })}
        <RevealItem>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group on-dark teal-surface flex h-full flex-col rounded-[1.5rem] p-4 text-white sm:rounded-[1.75rem] sm:p-6 transition-transform duration-500 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
                <MessageCircle className="size-5.5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="size-5 text-white/60 transition-all duration-300 group-hover:rotate-45 group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <p className="mt-5 text-[0.68rem] font-extrabold tracking-[0.16em] text-mint uppercase sm:mt-8 sm:text-xs">
              WhatsApp
            </p>
            <p className="mt-1.5 text-[0.92rem] leading-snug font-bold tracking-tight sm:text-[1.05rem]">
              Écrire au cabinet
            </p>
            <p className="mt-1 text-sm text-white/70">Réponse aux horaires d'ouverture</p>
          </a>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Services marquee + bento                                         */
/* ------------------------------------------------------------------ */

function ServicesMarquee() {
  const items = [...services, ...services];
  return (
    <div aria-hidden="true" className="mt-20 overflow-hidden border-y border-primary/8 py-6 sm:mt-28">
      <div className="marquee">
        {items.map((s, i) => (
          <span key={`${s.slug}-${i}`} className="flex items-center">
            <span
              className={cn(
                "px-8 text-3xl font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-[2.6rem]",
                i % 2 === 0 ? "text-primary" : "text-outline",
              )}
            >
              {s.title}
            </span>
            <HeartPulse className="size-6 text-pulse" />
          </span>
        ))}
      </div>
    </div>
  );
}

function ServicesSection() {
  const [first, ...rest] = services;
  return (
    <section aria-labelledby="soins-title" className="container-site py-20 sm:py-28">
      <SectionTitle
        id="soins-title"
        eyebrow="Soins & examens"
        title={
          <>
            Tous vos soins de médecine générale, <Highlight>au même endroit</Highlight>
          </>
        }
        description="Consultations, examens réalisés au cabinet et suivi dans la durée : chaque prise en charge commence par l'écoute et l'examen clinique."
        aside={
          <Link to="/soins" className={btn({ variant: "outline" })}>
            Tous les soins
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
      />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:[grid-auto-flow:dense]">
        {first ? (
          <RevealItem className="sm:col-span-2 lg:row-span-2">
            <ServiceCard service={first} variant="feature" index={0} className="h-full" />
          </RevealItem>
        ) : null}
        {rest.map((s) => (
          <RevealItem key={s.slug}>
            <ServiceCard service={s} />
          </RevealItem>
        ))}
        <RevealItem className="sm:col-span-2 lg:col-span-1">
          <Link
            to="/soins"
            className="group on-dark teal-surface flex h-full min-h-56 flex-col justify-between rounded-[1.75rem] p-7 text-white"
          >
            <span className="text-6xl font-extrabold tracking-[-0.05em] text-mint">
              {services.length}
            </span>
            <span>
              <span className="block text-xl leading-tight font-bold">
                soins proposés au cabinet
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-mint">
                Découvrir tous les soins
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </span>
          </Link>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Approach (sticky scroll)                                         */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    title: "Écoute",
    image: approcheEcoute,
    alt: "Échange entre un médecin et un patient lors d'une consultation",
    text: "Prendre le temps de comprendre ce qui vous amène, vos antécédents et votre quotidien, avant tout examen.",
  },
  {
    title: "Prévention & suivi",
    image: approchePrevention,
    alt: "Suivi de données de santé sur un écran au cabinet",
    text: "Repérer tôt les facteurs de risque et accompagner les maladies chroniques avec des consultations régulières.",
  },
  {
    title: "Examens au cabinet",
    image: approcheExamens,
    alt: "Échographe et électrocardiogramme dans une salle d'examen",
    text: "Échographie et électrocardiogramme réalisés sur place lorsqu'ils sont utiles, pour compléter l'examen clinique.",
  },
];

function ApproachSection() {
  return (
    <section aria-labelledby="approche-title" className="px-2.5 sm:px-3">
      <div className="rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionTitle
              id="approche-title"
              eyebrow="Notre approche"
              title={
                <>
                  Écouter, expliquer, <Highlight>suivre</Highlight>
                </>
              }
              description="Une médecine générale claire et posée, où chaque décision est expliquée et prise avec vous."
            />
            <Reveal delay={0.1} className="mt-10 grid grid-cols-3 gap-3">
              {[
                { value: String(services.length), label: "soins proposés" },
                { value: "2", label: "examens au cabinet" },
                { value: "6/7", label: "jours d'ouverture" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/70 p-4 hairline">
                  <p className="text-3xl font-extrabold tracking-tight text-primary">{s.value}</p>
                  <p className="mt-1 text-xs leading-snug font-semibold text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          <ol className="flex flex-col gap-5">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title}>
                <article className="group card-surface grid gap-2.5 rounded-[2rem] p-2.5 sm:grid-cols-[1fr_1.05fr]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] sm:aspect-auto sm:min-h-64">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:p-7">
                    <span className="text-outline text-7xl leading-none font-extrabold tracking-[-0.06em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="mt-8">
                      <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Chronic disease follow-up                                        */
/* ------------------------------------------------------------------ */

const chronic = [
  {
    title: "Diabète",
    icon: Droplet,
    slug: "suivi-diabete",
    items: ["Point sur les glycémies et l'HbA1c", "Examen des pieds", "Dépistage des complications"],
  },
  {
    title: "Hypertension",
    icon: Gauge,
    slug: "suivi-hypertension",
    items: ["Mesures de tension au calme", "Lecture des auto-mesures", "ECG au cabinet si utile"],
  },
  {
    title: "Poids & nutrition",
    icon: Scale,
    slug: "nutrition",
    items: ["Bilan des habitudes", "Objectifs progressifs", "Consultations de suivi"],
  },
] as const;

function ChronicSection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={ref} aria-labelledby="chronique-title" className="container-site py-20 sm:py-28">
      <div className="on-dark teal-surface relative isolate overflow-hidden rounded-[2.5rem] text-white">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="px-6 py-14 sm:px-12 sm:py-16 lg:py-20">
            <SectionTitle
              id="chronique-title"
              tone="dark"
              eyebrow="Maladies chroniques"
              title="Un suivi régulier, construit dans la durée"
              description="Diabète, hypertension, surpoids : ces situations demandent des contrôles réguliers. Chaque consultation de suivi fait le point, adapte la prise en charge et prépare la suivante."
            />
            <Reveal delay={0.1} className="mt-10">
              <a
                href={whatsappLink("Bonjour, je souhaite prendre rendez-vous pour une consultation de suivi au Cabinet du Dr Anys Chami.")}
                target="_blank"
                rel="noopener noreferrer"
                className={btn({ variant: "light", size: "lg" })}
              >
                <MessageCircle aria-hidden="true" />
                Planifier un suivi
              </a>
            </Reveal>
          </div>
          <div className="relative min-h-72 overflow-hidden lg:min-h-0">
            <motion.img
              src={suiviChronique}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ y }}
              className="absolute inset-0 h-[116%] w-full object-cover object-[28%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-primary via-primary/30 to-transparent lg:from-primary lg:via-primary/10"
            />
          </div>
        </div>

        <RevealGroup className="grid gap-3 border-t border-white/10 p-3 sm:p-4 md:grid-cols-3">
          {chronic.map(({ title, icon: Icon, slug, items }) => (
            <RevealItem key={slug}>
              <Link
                to="/soins/$slug"
                params={{ slug }}
                className="group glass-dark flex h-full flex-col rounded-[1.5rem] p-6 transition-colors hover:bg-white/14"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-mint text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="size-5 text-white/50 transition-all group-hover:rotate-45 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. About teaser                                                     */
/* ------------------------------------------------------------------ */

function AboutTeaser() {
  return (
    <section aria-labelledby="docteur-title" className="container-site pb-20 sm:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <DoctorCard className="aspect-[4/4.6] w-full" />
        </Reveal>
        <div>
          <Reveal>
            <span className="eyebrow">Le Docteur</span>
            <h2
              id="docteur-title"
              className="mt-6 text-[2.6rem] leading-[1] font-extrabold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl"
            >
              {site.doctorName}
            </h2>
            <p className="mt-3 text-lg font-semibold text-primary">
              {site.doctorTitle} à {site.city}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2.5">
            {[
              { icon: GraduationCap, label: site.degree },
              { icon: Building2, label: site.education },
              { icon: MapPin, label: `Cabinet à ${site.city}` },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2 text-sm font-semibold text-foreground hairline"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-mint text-primary">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                {label}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.14} className="relative mt-10 border-l-2 border-pulse pl-6 sm:pl-8">
            <p className="text-xl leading-relaxed font-medium tracking-tight text-foreground sm:text-2xl">
              Au cabinet, chaque consultation laisse le temps d'écouter, d'examiner et
              d'expliquer, pour vous aider à comprendre votre santé et à prendre, ensemble, les
              décisions qui vous concernent.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <Link to="/le-docteur" className={btn({ variant: "primary", size: "lg" })}>
              Découvrir le parcours
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link to="/soins" className={btn({ variant: "outline", size: "lg" })}>
              Voir les soins
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Booking steps                                                    */
/* ------------------------------------------------------------------ */

const steps = [
  {
    icon: MessageCircle,
    title: "Contactez le cabinet",
    text: "Par WhatsApp ou par téléphone, aux horaires d'ouverture.",
  },
  {
    icon: CalendarDays,
    title: "Choisissez votre créneau",
    text: "Indiquez votre nom et le motif : un rendez-vous vous est proposé.",
  },
  {
    icon: MapPin,
    title: "Venez au cabinet",
    text: "Au 1er étage, appartement 2, avec vos documents médicaux.",
  },
];

function StepsSection() {
  return (
    <section aria-labelledby="rdv-title" className="px-2.5 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-28">
        <div className="container-site">
          <SectionTitle
            id="rdv-title"
            align="center"
            eyebrow="Rendez-vous"
            title={
              <>
                Prendre rendez-vous en <Highlight>3 étapes</Highlight>
              </>
            }
            description="Simple et rapide, sans inscription ni application."
          />

          <div className="relative mt-16">
            <div aria-hidden="true" className="absolute inset-x-0 top-16 hidden lg:block">
              <EcgLine beats={3} duration={2.6} className="h-12" />
            </div>
            <RevealGroup as="ol" className="relative grid gap-4 lg:grid-cols-3 lg:gap-8">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <RevealItem as="li" key={title}>
                  <article className="card-surface h-full rounded-[2rem] p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lift">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="text-outline text-6xl leading-none font-extrabold tracking-[-0.06em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-10 text-xl font-extrabold tracking-tight text-foreground">
                      {title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">{text}</p>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={btn({ variant: "primary", size: "lg" })}
            >
              <MessageCircle aria-hidden="true" />
              Écrire sur WhatsApp
            </a>
            {site.phones.map((p) => (
              <a key={p.raw} href={`tel:${p.tel}`} className={btn({ variant: "outline", size: "lg" })}>
                <Phone aria-hidden="true" />
                {p.display}
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Latest posts                                                     */
/* ------------------------------------------------------------------ */

function LatestPosts() {
  const [featured, ...others] = sortedPosts().slice(0, 3);
  return (
    <section aria-labelledby="conseils-title" className="container-site py-20 sm:py-28">
      <SectionTitle
        id="conseils-title"
        eyebrow="Conseils santé"
        title={
          <>
            Comprendre pour <Highlight>mieux agir</Highlight>
          </>
        }
        description="Des articles courts et pédagogiques sur des questions de santé courantes."
        aside={
          <Link to="/conseils-sante" className={btn({ variant: "outline" })}>
            Tous les articles
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
      />
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {featured ? (
          <Reveal>
            <PostCard post={featured} variant="feature" className="h-full" />
          </Reveal>
        ) : null}
        <RevealGroup className="grid gap-4">
          {others.map((p) => (
            <RevealItem key={p.slug}>
              <PostCard post={p} variant="compact" className="h-full min-h-44" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. FAQ                                                              */
/* ------------------------------------------------------------------ */

function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="px-2.5 sm:px-3">
      <div className="rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionTitle
              id="faq-title"
              eyebrow="Questions fréquentes"
              title="Vos questions, nos réponses"
              description="Rendez-vous, horaires, documents à apporter : l'essentiel pour préparer votre venue."
            />
            <Reveal delay={0.1} className="on-dark teal-surface mt-10 rounded-[1.75rem] p-7 text-white">
              <p className="text-lg font-bold tracking-tight">Une autre question ?</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Le cabinet vous répond par WhatsApp ou par téléphone aux horaires d'ouverture.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn({ variant: "light", size: "sm" })}
                >
                  <MessageCircle aria-hidden="true" />
                  WhatsApp
                </a>
                <Link to="/infos-pratiques" className={btn({ variant: "outlineLight", size: "sm" })}>
                  Infos pratiques
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <FaqList items={faq} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Location                                                        */
/* ------------------------------------------------------------------ */

function LocationSection() {
  return (
    <section aria-labelledby="localisation-title" className="container-site pt-20 sm:pt-28">
      <SectionTitle
        id="localisation-title"
        eyebrow="Localisation"
        title={
          <>
            Le cabinet, au cœur de <Highlight>Mohammedia</Highlight>
          </>
        }
        aside={
          <a
            href={directionsLink}
            target="_blank"
            rel="noopener noreferrer"
            className={btn({ variant: "primary" })}
          >
            <Navigation aria-hidden="true" />
            Itinéraire
          </a>
        }
      />
      <div className="mt-12 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <Reveal>
          <MapEmbed className="h-full min-h-[26rem] lg:min-h-[34rem]" />
        </Reveal>
        <Reveal delay={0.08} className="card-surface flex flex-col rounded-[2rem] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-extrabold tracking-tight text-foreground">Horaires</h3>
            <OpenBadge className="text-xs" />
          </div>
          <HoursTable withBar className="-mx-2 mt-4" />
          <div className="mt-auto grid gap-2 border-t border-primary/8 pt-5">
            <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <Building2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {site.address.street} — {site.address.unit}
            </p>
            <Link
              to="/infos-pratiques"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              Accès & documents à apporter
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
