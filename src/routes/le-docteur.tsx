import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Ear,
  GraduationCap,
  MapPin,
  MessageSquareText,
  Repeat,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import leDocteurImg from "@/assets/images/le-docteur.jpg";
import { CTABand } from "@/components/site/CTABand";
import { DoctorCard } from "@/components/site/DoctorCard";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { Highlight, SectionTitle } from "@/components/site/SectionTitle";
import { site } from "@/config/site";
import { services } from "@/data/services";

export const Route = createFileRoute("/le-docteur")({
  head: () => ({
    meta: [
      { title: "Le Docteur – Dr Anys Chami, médecin généraliste à Mohammedia" },
      {
        name: "description",
        content:
          "Dr Anys Chami, docteur en médecine (MD) de la Faculté de Médecine et de Pharmacie de Casablanca, médecin généraliste à Mohammedia : parcours, domaines d'activité et valeurs.",
      },
    ],
  }),
  component: DoctorPage,
});

const values = [
  {
    icon: Ear,
    title: "Écoute",
    text: "Chaque consultation commence par vous laisser le temps d'expliquer ce qui vous amène, avec vos mots.",
  },
  {
    icon: MessageSquareText,
    title: "Clarté",
    text: "Expliquer simplement ce qui est observé, les examens proposés et les options possibles, pour décider ensemble.",
  },
  {
    icon: ShieldCheck,
    title: "Prévention",
    text: "Repérer tôt les facteurs de risque et donner des repères concrets pour préserver sa santé au quotidien.",
  },
  {
    icon: Repeat,
    title: "Suivi",
    text: "Accompagner dans la durée, consultation après consultation, notamment pour les maladies chroniques et la grossesse.",
  },
];

const timeline = [
  {
    icon: GraduationCap,
    title: site.degree,
    text: site.education,
  },
  {
    icon: Stethoscope,
    title: site.doctorTitle,
    text: `Cabinet de médecine générale à ${site.city}`,
  },
];

function DoctorPage() {
  return (
    <>
      <PageHeader
        image={leDocteurImg}
        imagePosition="30% center"
        eyebrow="Le Docteur"
        title={site.doctorName}
        description="Médecin généraliste à Mohammedia, docteur en médecine de la Faculté de Médecine et de Pharmacie de Casablanca."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Le Docteur" }]}
      >
        {[
          { icon: GraduationCap, label: site.degree },
          { icon: MapPin, label: site.city },
        ].map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold"
          >
            <Icon className="size-4 text-mint" aria-hidden="true" />
            {label}
          </span>
        ))}
      </PageHeader>

      {/* Intro */}
      <section aria-labelledby="bio-title" className="container-site py-20 sm:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32">
            <DoctorCard className="aspect-[4/4.8] w-full" />
          </Reveal>

          <div>
            <SectionTitle
              id="bio-title"
              eyebrow="Présentation"
              title={
                <>
                  Une médecine générale <Highlight>proche de vous</Highlight>
                </>
              }
            />

            <Reveal className="relative mt-10 rounded-[2rem] bg-sand p-7 sm:p-9">
              <span className="text-xs font-extrabold tracking-[0.16em] text-primary uppercase">
                Notre engagement
              </span>
              <p className="mt-4 text-xl leading-relaxed font-semibold tracking-tight text-foreground sm:text-[1.6rem] sm:leading-snug">
                Prendre le temps d'écouter, examiner avec soin et expliquer clairement : c'est la
                base d'un suivi de confiance, construit avec chaque patient.
              </p>
            </Reveal>

            <Reveal className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Le {site.doctorName} exerce la médecine générale à Mohammedia, au sein d'un cabinet
                pensé pour accueillir chaque patient dans le calme et la discrétion.
              </p>
              <p>
                La médecine générale est souvent le premier interlocuteur en matière de santé : elle
                permet de prendre en charge les problèmes courants, d'assurer la prévention et de
                suivre dans la durée les maladies chroniques, en coordination avec les autres
                professionnels de santé lorsque c'est nécessaire.
              </p>
              <p>
                Au cabinet, certains examens comme l'échographie et l'électrocardiogramme peuvent
                être réalisés sur place, pour compléter l'examen clinique sans multiplier les
                déplacements.
              </p>
            </Reveal>

            {/* Parcours */}
            <Reveal className="mt-16">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Parcours
              </h2>
              <ol className="relative mt-8 space-y-4 before:absolute before:top-6 before:bottom-6 before:left-[1.85rem] before:w-px before:bg-primary/15">
                {timeline.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="card-surface relative flex items-center gap-5 rounded-[1.5rem] p-3.5 pr-6">
                    <span className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-lg font-bold tracking-tight text-foreground">{title}</p>
                      <p className="text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section aria-labelledby="domaines-title" className="container-site pb-20 sm:pb-28">
        <SectionTitle
          id="domaines-title"
          eyebrow="Domaines d'activité"
          title="Ce que le cabinet prend en charge"
          description="Consultations, examens réalisés sur place et suivi au long cours."
        />
        <RevealGroup as="ul" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <RevealItem as="li" key={s.slug}>
              <Link
                to="/soins/$slug"
                params={{ slug: s.slug }}
                className="group card-surface flex h-full items-center gap-4 rounded-[1.5rem] p-4 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint/70 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <s.icon className="size-5.5" aria-hidden="true" />
                </span>
                <span className="flex-1 font-bold tracking-tight text-foreground">{s.title}</span>
                <ArrowUpRight
                  className="size-4.5 text-primary/40 transition-all group-hover:rotate-45 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Valeurs */}
      <section aria-labelledby="valeurs-title" className="px-2.5 sm:px-3">
        <div className="on-dark teal-surface rounded-[2rem] py-20 text-white sm:rounded-[2.5rem] sm:py-28">
          <div className="container-site">
            <SectionTitle
              id="valeurs-title"
              tone="dark"
              eyebrow="Valeurs"
              title="Ce qui guide chaque consultation"
              align="center"
            />
            <RevealGroup as="ul" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => (
                <RevealItem as="li" key={v.title}>
                  <div className="glass-dark flex h-full flex-col rounded-[1.75rem] p-7 transition-colors hover:bg-white/12">
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-mint text-primary">
                        <v.icon className="size-5.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-white/40 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-10 text-2xl font-extrabold tracking-tight">{v.title}</h3>
                    <p className="mt-3 leading-relaxed text-white/75">{v.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section aria-label="Informations complémentaires" className="container-site pt-20 sm:pt-28">
        <Reveal className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: GraduationCap, k: "Formation", v: site.education },
            { icon: Building2, k: "Cabinet", v: `${site.address.street}, ${site.address.unit}` },
            { icon: MapPin, k: "Ville", v: `${site.address.postalCode} ${site.city}` },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="card-surface rounded-[1.5rem] p-6">
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <p className="mt-5 text-xs font-extrabold tracking-[0.16em] text-muted-foreground uppercase">
                {k}
              </p>
              <p className="mt-1.5 font-bold tracking-tight text-foreground">{v}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
