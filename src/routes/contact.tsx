import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Lock,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import contactImg from "@/assets/images/contact.jpg";
import { btn } from "@/components/site/button-styles";
import { EmergencyNotice } from "@/components/site/EmergencyNotice";
import { HoursTable } from "@/components/site/HoursTable";
import { MapEmbed } from "@/components/site/MapEmbed";
import { OpenBadge } from "@/components/site/OpenBadge";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { Highlight, SectionTitle } from "@/components/site/SectionTitle";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { site, whatsappLink } from "@/config/site";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & rendez-vous – Cabinet Dr Anys Chami, Mohammedia" },
      {
        name: "description",
        content:
          "Contactez le Cabinet du Dr Anys Chami à Mohammedia par téléphone au 07 77 02 60 52 ou 06 53 54 89 88, ou par WhatsApp, pour prendre rendez-vous.",
      },
    ],
  }),
  component: ContactPage,
});

const OTHER = "Autre motif";
const motifs = [...services.map((s) => s.title), OTHER];
const MAX_MESSAGE = 800;

const schema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom et prénom.")
    .max(80, "Le nom ne doit pas dépasser 80 caractères."),
  telephone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9 .-]{7,18}$/, "Veuillez indiquer un numéro de téléphone valide."),
  motif: z.string().min(1, "Veuillez choisir un motif de consultation."),
  message: z
    .string()
    .trim()
    .max(MAX_MESSAGE, `Le message ne doit pas dépasser ${MAX_MESSAGE} caractères.`),
});

type FormValues = z.infer<typeof schema>;

const fieldBase =
  "peer w-full rounded-2xl border border-input bg-white px-4 text-base text-foreground shadow-none transition-[border-color,box-shadow] placeholder:text-transparent focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/12 focus-visible:outline-none aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/15";

/** Floating label: sits inside the field, moves up when focused or filled. */
const floatLabel =
  "pointer-events-none absolute top-4 left-4 origin-left text-base text-muted-foreground transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold";

function ContactPage() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nom: "", telephone: "", motif: "", message: "" },
  });
  const messageLength = watch("message")?.length ?? 0;

  const onSubmit = (values: FormValues) => {
    const lines = [
      "Bonjour, je souhaite prendre rendez-vous au Cabinet du Dr Anys Chami.",
      "",
      `Nom : ${values.nom}`,
      `Téléphone : ${values.telephone}`,
      `Motif : ${values.motif}`,
    ];
    if (values.message) lines.push(`Message : ${values.message}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
    reset();
  };

  const actions = [
    ...site.phones.map((p, i) => ({
      key: p.raw,
      href: `tel:${p.tel}`,
      icon: Phone,
      label: i === 0 ? "Appeler le cabinet" : "Autre numéro",
      value: p.display,
      external: false,
      dark: false,
    })),
    {
      key: "wa",
      href: whatsappLink(),
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Écrire au cabinet",
      external: true,
      dark: true,
    },
  ];

  return (
    <>
      <PageHeader
        image={contactImg}
        eyebrow="Contact"
        title="Prendre rendez-vous"
        description="Par téléphone, par WhatsApp ou via le formulaire ci-dessous : le cabinet vous répond aux horaires d'ouverture."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Contact" }]}
      >
        <OpenBadge tone="dark" showDetail />
      </PageHeader>

      {/* Action cards, overlapping the header */}
      <section aria-label="Coordonnées" className="container-site relative z-10 -mt-12 sm:-mt-16">
        <RevealGroup className="grid gap-3 md:grid-cols-3">
          {actions.map(({ key, href, icon: Icon, label, value, external, dark }) => (
            <RevealItem key={key}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group flex h-full items-center gap-4 rounded-[1.75rem] p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:p-6",
                  dark ? "on-dark teal-surface text-white" : "card-surface",
                )}
              >
                <span
                  className={cn(
                    "flex size-14 shrink-0 items-center justify-center rounded-2xl",
                    dark ? "bg-white text-primary" : "bg-primary text-white",
                  )}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-xs font-extrabold tracking-[0.14em] uppercase",
                      dark ? "text-mint" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </span>
                  <span className="mt-1 block text-xl font-extrabold tracking-tight tabular-nums">
                    {value}
                  </span>
                </span>
                <ArrowUpRight
                  className={cn(
                    "size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45",
                    dark ? "text-white/70" : "text-primary/50",
                  )}
                  aria-hidden="true"
                />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section aria-labelledby="form-title" className="container-site py-20 sm:py-28">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <Reveal className="card-surface relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <span className="eyebrow">Formulaire</span>
            <h2
              id="form-title"
              className="mt-6 text-[2rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-foreground sm:text-[2.6rem]"
            >
              Demande de <Highlight>rendez-vous</Highlight>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Remplissez ce formulaire : un message WhatsApp pré-rempli s'ouvrira pour l'envoyer au
              cabinet.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint/50 px-3 py-1.5 text-xs font-semibold text-primary">
              <Lock className="size-3.5" aria-hidden="true" />
              Aucune donnée n'est enregistrée sur ce site
            </p>

            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="mt-10 flex flex-col items-start rounded-[1.75rem] bg-sand p-7 sm:p-9"
                  role="status"
                >
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-white">
                    <Check className="size-7" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-2xl font-extrabold tracking-tight text-foreground">
                    Votre message est prêt
                  </p>
                  <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                    WhatsApp s'est ouvert dans un nouvel onglet : il ne vous reste qu'à envoyer le
                    message. Le cabinet vous répondra aux horaires d'ouverture.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className={cn(btn({ variant: "outline" }), "mt-7")}
                  >
                    <RotateCcw aria-hidden="true" />
                    Nouvelle demande
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-10 grid gap-4 sm:grid-cols-2"
                >
                  <Field htmlFor="nom" error={errors.nom?.message}>
                    <input
                      id="nom"
                      type="text"
                      autoComplete="name"
                      placeholder="Nom et prénom"
                      aria-invalid={errors.nom ? true : undefined}
                      aria-describedby={errors.nom ? "nom-error" : undefined}
                      className={cn(fieldBase, "h-15 pt-5")}
                      {...register("nom")}
                    />
                    <label htmlFor="nom" className={floatLabel}>
                      Nom et prénom
                    </label>
                  </Field>
                  <Field htmlFor="telephone" error={errors.telephone?.message}>
                    <input
                      id="telephone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Téléphone"
                      aria-invalid={errors.telephone ? true : undefined}
                      aria-describedby={errors.telephone ? "telephone-error" : undefined}
                      className={cn(fieldBase, "h-15 pt-5")}
                      {...register("telephone")}
                    />
                    <label htmlFor="telephone" className={floatLabel}>
                      Téléphone
                    </label>
                  </Field>
                  <Field htmlFor="motif" error={errors.motif?.message} className="sm:col-span-2">
                    <Controller
                      control={control}
                      name="motif"
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger
                            id="motif"
                            ref={field.ref}
                            onBlur={field.onBlur}
                            aria-label="Motif de consultation"
                            aria-invalid={errors.motif ? true : undefined}
                            aria-describedby={errors.motif ? "motif-error" : undefined}
                            className={cn(
                              fieldBase,
                              "h-15! rounded-2xl text-left data-[placeholder]:text-muted-foreground",
                            )}
                          >
                            <SelectValue placeholder="Motif de consultation" />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl">
                            {motifs.map((m) => (
                              <SelectItem key={m} value={m} className="min-h-10 rounded-xl">
                                {m}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                  <Field htmlFor="message" error={errors.message?.message} className="sm:col-span-2">
                    <textarea
                      id="message"
                      rows={5}
                      maxLength={MAX_MESSAGE}
                      placeholder="Message"
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? "message-error" : "message-count"}
                      className={cn(fieldBase, "min-h-40 resize-y pt-7 pb-3.5")}
                      {...register("message")}
                    />
                    <label htmlFor="message" className={floatLabel}>
                      Message (facultatif) — disponibilités, précisions…
                    </label>
                    <span
                      id="message-count"
                      className="absolute right-4 bottom-3 text-xs font-semibold text-muted-foreground tabular-nums"
                    >
                      {messageLength}/{MAX_MESSAGE}
                    </span>
                  </Field>
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-sm text-muted-foreground">
                      Merci de ne pas transmettre d'informations médicales détaillées par message.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-primary py-2 pr-2 pl-7 font-bold text-white transition-colors hover:bg-[oklch(0.33_0.06_220)] disabled:opacity-60"
                    >
                      Envoyer via WhatsApp
                      <span className="flex size-10 items-center justify-center rounded-full bg-white text-primary transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <Send className="size-4.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Map + hours */}
          <div className="flex flex-col gap-4">
            <Reveal delay={0.05} className="flex-1">
              <MapEmbed className="h-full min-h-[26rem]" />
            </Reveal>
            <Reveal delay={0.1} className="card-surface rounded-[2rem] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2">
                <p className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-foreground">
                  <Clock className="size-5 text-primary" aria-hidden="true" />
                  Horaires
                </p>
                <OpenBadge className="text-xs" />
              </div>
              <HoursTable className="mt-3" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-site pb-20 sm:pb-28" aria-label="Urgences">
        <SectionTitle
          eyebrow="Important"
          title="En cas d'urgence"
          className="mb-8"
        />
        <EmergencyNotice />
      </section>
    </>
  );
}

function Field({
  htmlFor,
  error,
  className,
  children,
}: {
  htmlFor: string;
  error?: string | undefined;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="relative">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="px-1 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
