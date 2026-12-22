import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useState } from "react";

import post3 from "@/assets/images/blog/post-3.jpg";
import { CTABand } from "@/components/site/CTABand";
import { PageHeader } from "@/components/site/PageHeader";
import { PostCard } from "@/components/site/PostCard";
import { Reveal } from "@/components/site/Reveal";
import { POST_CATEGORIES, sortedPosts, type PostCategory } from "@/data/posts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conseils-sante/")({
  head: () => ({
    meta: [
      { title: "Conseils santé – Cabinet Dr Anys Chami, Mohammedia" },
      {
        name: "description",
        content:
          "Articles pédagogiques du Cabinet Dr Anys Chami : hypertension, diabète de type 2, bilan de santé… des repères simples pour mieux comprendre votre santé.",
      },
    ],
  }),
  component: BlogPage,
});

type Filter = "Tous" | PostCategory;

function BlogPage() {
  const [filter, setFilter] = useState<Filter>("Tous");
  const reduce = useReducedMotion();
  const all = sortedPosts();
  const visible = filter === "Tous" ? all : all.filter((p) => p.topics.includes(filter));
  const filters: Filter[] = ["Tous", ...POST_CATEGORIES];
  const [featured, ...rest] = visible;

  return (
    <>
      <PageHeader
        image={post3}
        eyebrow="Conseils santé"
        title="Comprendre pour mieux prendre soin de soi"
        description="Des articles courts, généraux et pédagogiques. Ils ne remplacent pas une consultation, mais aident à préparer les bonnes questions."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Conseils santé" }]}
      >
        <span className="glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold">
          <span className="text-lg font-extrabold text-mint">{all.length}</span> articles
        </span>
      </PageHeader>

      <section aria-labelledby="articles-title" className="container-site py-16 sm:py-24">
        <h2 id="articles-title" className="sr-only">
          Articles
        </h2>

        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="card-surface flex w-fit max-w-full flex-wrap gap-1 rounded-[1.6rem] p-1.5 sm:rounded-full"
          >
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-colors",
                    active ? "text-white" : "text-foreground/70 hover:text-primary",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="blog-filter"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{f}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
            <span className="text-2xl font-extrabold text-primary tabular-nums">{visible.length}</span>{" "}
            article{visible.length > 1 ? "s" : ""}
          </p>
        </Reveal>

        <motion.ul layout={!reduce} className="mt-10 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {featured ? (
              <motion.li
                key={`feat-${featured.slug}`}
                layout={!reduce}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-2"
              >
                <PostCard post={featured} variant="feature" className="min-h-[30rem]" />
              </motion.li>
            ) : null}
            {rest.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <PostCard post={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-14 flex items-start gap-4 rounded-[1.75rem] bg-sand p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary hairline">
            <Info className="size-5" aria-hidden="true" />
          </span>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Les informations publiées ici sont générales et ne remplacent pas une consultation
            médicale. Pour toute question sur votre situation, parlez-en à votre médecin.
          </p>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
