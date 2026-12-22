import { createFileRoute } from "@tanstack/react-router";
import {
  Accessibility,
  Building2,
  ClipboardList,
  Clock,
  FileHeart,
  FileText,
  IdCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";

import infosImg from "@/assets/images/infos-pratiques.jpg";
import { btn } from "@/components/site/button-styles";
import { CTABand } from "@/components/site/CTABand";
import { EmergencyNotice } from "@/components/site/EmergencyNotice";
import { HoursTable } from "@/components/site/HoursTable";
import { MapEmbed } from "@/components/site/MapEmbed";
import { OpenBadge } from "@/components/site/OpenBadge";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { Highlight, SectionTitle } from "@/components/site/SectionTitle";
import { directionsLink, site, whatsappLink } from "@/config/site";

export const Route = createFileRoute("/infos-pratiques")({
  head: () => ({
    meta: [
      { title: "Infos pratiques – Horaires, accès et documents | Cabinet Dr Anys Chami" },
      {
        name: "description",
        content:
          "Horaires d'ouverture, adresse et accès au cabinet (1er étage, appartement 2), documents à apporter et numéros d'urgence. Cabinet Dr Anys Chami, Mohammedia.",
      },
    ],
  }),
  component: InfosPage,
});

const documents = [
  { icon: IdCard, title: "Carte d'identité (CIN)", text: "Pour la constitution ou la mise à jour de votre dossier." },
  { icon: ShieldCheck, title: "Carte AMO ou de mutuelle", text: "Pour faciliter vos démarches de remboursement." },
  { icon: ClipboardList, title: "Ordonnances en cours", text: "Ou la liste précise des médicaments que vous prenez." },
  { icon: FileText, title: "Résultats d'analyses", text: "Ainsi que vos comptes rendus d'examens et d'imagerie récents." },
  { icon: FileHeart, title: "Carnet de grossesse", text: "Si vous êtes suivie pour une grossesse." },
];

function InfosPage() {
  return (
    <>
      <PageHeader
        image={infosImg}
        eyebrow="Infos pratiques"
        title="Préparer votre venue au cabinet"
        description="Adresse, accès, horaires et documents à apporter : tout ce qu'il faut savoir avant votre consultation."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Infos pratiques" }]}
      >
        <OpenBadge tone="dark" showDetail />
      </PageHeader>

      {/* Bento: map + access */}
      <section aria-labelledby="acces-title" className="container-site py-20 sm:py-28">
        <SectionTitle
          id="acces-title"
          eyebrow="Adresse & accès"
          title={
            <>
              Trouver <Highlight>le cabinet</Highlight>
            </>
          }
          aside={
            <a href={directionsLink} target="_blank" rel="noopener noreferrer" className={btn({ variant: "primary" })}>
              <Navigation aria-hidden="true" />
              Itinéraire
            </a>
          }
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <MapEmbed className="h-full min-h-[28rem] lg:min-h-[36rem]" />
          </Reveal>

          <Reveal delay={0.05} className="card-surface rounded-[2rem] p-6 sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-mint/70 text-primary">
              <MapPin className="size-5.5" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-extrabold tracking-[0.16em] text-muted-foreground uppercase">
              Adresse
            </p>
            <address className="mt-2 not-italic">
              <p className="text-lg font-bold tracking-tight text-foreground">{site.address.street}</p>
              <p className="mt-1 text-muted-foreground">
                {site.address.postalCode} {site.address.city}, {site.address.country}
              </p>
            </address>
          </Reveal>

          <Reveal delay={0.1} className="on-dark teal-surface rounded-[2rem] p-6 text-white sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary">
              <Building2 className="size-5.5" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-extrabold tracking-[0.16em] text-mint uppercase">Accès</p>
            <p className="mt-2 text-lg font-bold tracking-tight">1er étage, appartement 2</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Le cabinet se situe au premier étage de l'immeuble.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/75">
              <Accessibility className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
              Difficulté à vous déplacer ? Signalez-le lors de la prise de rendez-vous.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hours */}
      <section id="horaires" aria-labelledby="horaires-title" className="px-2.5 sm:px-3">
        <div className="rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-28">
          <div className="container-site grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionTitle
                id="horaires-title"
                eyebrow="Horaires"
                title="Quand venir au cabinet"
                description="Les consultations se font sur rendez-vous, par téléphone ou par WhatsApp."
              />
              <Reveal delay={0.1} className="mt-10 grid gap-3 sm:grid-cols-2">
                {site.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:${p.tel}`}
                    className="group card-surface flex items-center gap-3.5 rounded-[1.5rem] p-4 transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                  >
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
                      <Phone className="size-4.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-muted-foreground">{p.label}</span>
                      <span className="block font-extrabold tracking-tight text-foreground tabular-nums">
                        {p.display}
                      </span>
                    </span>
                  </a>
                ))}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn({ variant: "primary", size: "lg" })} sm:col-span-2`}
                >
                  <MessageCircle aria-hidden="true" />
                  Prendre rendez-vous sur WhatsApp
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.08} className="card-surface rounded-[2rem] p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2">
                <p className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground">
                  <Clock className="size-5 text-primary" aria-hidden="true" />
                  Horaires d'ouverture
                </p>
                <OpenBadge className="text-xs" showDetail />
              </div>
              <HoursTable withBar className="mt-5" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="documents-title" className="container-site py-20 sm:py-28">
        <SectionTitle
          id="documents-title"
          eyebrow="Avant la consultation"
          title="Documents à apporter"
          description="Pour que la consultation soit la plus utile possible, pensez à vous munir de :"
        />
        <RevealGroup as="ul" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {documents.map((d, i) => (
            <RevealItem as="li" key={d.title}>
              <div className="group card-surface flex h-full flex-col rounded-[1.75rem] p-6 transition-transform duration-500 hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-mint/70 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <d.icon className="size-5.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-primary/30 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-lg leading-snug font-bold tracking-tight text-foreground">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <EmergencyNotice className="mt-12" />
      </section>

      <CTABand />
    </>
  );
}
