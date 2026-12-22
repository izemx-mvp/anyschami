import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, HeartPulse, ScanHeart, Stethoscope } from "lucide-react";
import { useState } from "react";

import soinsImg from "@/assets/images/soins.jpg";
import { CTABand } from "@/components/site/CTABand";
import { EmergencyNotice } from "@/components/site/EmergencyNotice";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SERVICE_CATEGORIES, services, type ServiceCategory } from "@/data/services";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/soins/")({
  head: () => ({
    meta: [
      { title: "Soins & examens – Cabinet Dr Anys Chami, Mohammedia" },
      {
        name: "description",
        content:
          "Consultation générale, échographie, électrocardiogramme, nutrition, suivi du diabète, de l'hypertension et de la grossesse, hijama : les soins proposés au cabinet à Mohammedia.",
      },
    ],
  }),
  component: SoinsPage,
});

type Filter = "Tous" | ServiceCategory;

const categoryIcon: Record<Filter, typeof Stethoscope> = {
  Tous: HeartPulse,
  Consultations: Stethoscope,
  "Examens au cabinet": ScanHeart,
  Suivi: Activity,
  Hijama: HeartPulse,
};

function SoinsPage() {
  const [filter, setFilter] = useState<Filter>("Tous");
  const reduce = useReducedMotion();
  const filters: Filter[] = ["Tous", ...SERVICE_CATEGORIES];
  const visible = filter === "Tous" ? services : services.filter((s) => s.category === filter);

  return (
    <>
      <PageHeader
        image={soinsImg}
        eyebrow="Soins & examens"
        title="Les soins proposés au cabinet"
        description="De la consultation au suivi des maladies chroniques, en passant par les examens réalisés sur place : découvrez chaque prise en charge en détail."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Soins" }]}
      >
        <span className="glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold">
          <span className="text-lg font-extrabold text-mint">{services.length}</span> soins &
          examens
        </span>
      </PageHeader>

      <section aria-labelledby="liste-soins" className="container-site py-16 sm:py-24">
        <h2 id="liste-soins" className="sr-only">
          Liste des soins
        </h2>

        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="card-surface flex w-fit max-w-full flex-wrap gap-1 rounded-[1.6rem] p-1.5 sm:rounded-full"
          >
            {filters.map((f) => {
              const active = filter === f;
              const Icon = categoryIcon[f];
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors sm:px-5",
                    active ? "text-white" : "text-foreground/70 hover:text-primary",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="soins-filter"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <Icon className="relative size-4" aria-hidden="true" />
                  <span className="relative">{f}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
            <span className="text-2xl font-extrabold text-primary tabular-nums">
              {visible.length}
            </span>{" "}
            soin{visible.length > 1 ? "s" : ""} affiché{visible.length > 1 ? "s" : ""}
          </p>
        </Reveal>

        <motion.ul layout={!reduce} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((s, i) => (
              <motion.li
                key={s.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className={cn(filter === "Tous" && i === 0 && "sm:col-span-2")}
              >
                <ServiceCard
                  service={s}
                  variant={filter === "Tous" && i === 0 ? "feature" : "default"}
                  index={i}
                  className="h-full"
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <EmergencyNotice className="mt-16" />
      </section>

      <CTABand />
    </>
  );
}
