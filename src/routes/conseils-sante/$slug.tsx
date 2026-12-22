import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Info,
  Lightbulb,
  MessageCircle,
  Share2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { btn } from "@/components/site/button-styles";
import { CTABand } from "@/components/site/CTABand";
import { EcgLine } from "@/components/site/EcgLine";
import { PostCard } from "@/components/site/PostCard";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";
import { whatsappLink } from "@/config/site";
import {
  formatPostDate,
  getPost,
  readingTime,
  relatedPosts,
  type ContentBlock,
  type Post,
} from "@/data/posts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/conseils-sante/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { slug: post.slug };
  },
  head: ({ loaderData }) => {
    const post = loaderData ? getPost(loaderData.slug) : undefined;
    if (!post) return { meta: [{ title: "Article introuvable – Cabinet Dr Anys Chami" }] };
    return {
      meta: [
        { title: `${post.title} – Conseils santé | Cabinet Dr Anys Chami` },
        { name: "description", content: post.excerpt },
      ],
    };
  },
  component: PostPage,
});

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          id={block.id}
          className="mt-16 scroll-mt-32 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-[2.1rem]"
        >
          {block.text}
        </h2>
      );
    case "paragraph":
      return <p className="mt-6 text-[1.125rem] leading-[1.85] text-foreground/80">{block.text}</p>;
    case "list":
      return (
        <ul className="mt-6 grid gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 rounded-2xl bg-sand/70 px-4 py-3.5 text-[1.05rem] leading-relaxed text-foreground/85">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside
          aria-label={block.title}
          className="on-dark teal-surface relative mt-14 overflow-hidden rounded-[2rem] p-7 text-white sm:p-10"
        >
          <div aria-hidden="true" className="absolute inset-x-0 bottom-3 opacity-30">
            <EcgLine beats={3} className="h-10" />
          </div>
          <p className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-mint text-primary">
              <Lightbulb className="size-5" aria-hidden="true" />
            </span>
            {block.title}
          </p>
          <ul className="relative mt-6 space-y-3.5">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-white/90">
                <Check className="mt-1 size-4 shrink-0 text-mint" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      );
  }
}

function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");
  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [key]);
  return active;
}

function ShareButtons({ post }: { post: Post }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Lien copié");
    } catch {
      toast.error("Impossible de copier le lien");
    }
  };
  const shareWa = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${post.title} — ${window.location.href}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.16em] text-muted-foreground uppercase">
        <Share2 className="size-3.5" aria-hidden="true" />
        Partager
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copier le lien de l'article"
        className="flex size-10 items-center justify-center rounded-full bg-white text-primary hairline transition-colors hover:bg-mint"
      >
        <Copy className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={shareWa}
        aria-label="Partager l'article sur WhatsApp"
        className="flex size-10 items-center justify-center rounded-full bg-white text-primary hairline transition-colors hover:bg-mint"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function PostPage() {
  const { slug } = Route.useLoaderData();
  const post = getPost(slug) as Post;
  const reduce = useReducedMotion();
  const headings = post.content.filter(
    (b): b is Extract<ContentBlock, { type: "heading" }> => b.type === "heading",
  );
  const active = useActiveHeading(headings.map((h) => h.id));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const rise = (delay: number) =>
    ({
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: reduce ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-pulse"
      />

      {/* Immersive hero */}
      <div className="px-2.5 pt-2.5 sm:px-3 sm:pt-3">
        <header className="on-dark relative isolate flex min-h-[38rem] items-end overflow-hidden rounded-[2rem] text-white sm:min-h-[44rem] sm:rounded-[2.5rem]">
          <img
            src={post.image}
            alt={post.imageAlt}
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.22_0.045_224/0.97)] via-[oklch(0.26_0.05_222/0.6)] to-[oklch(0.26_0.05_222/0.15)]"
          />
          <div className="container-site pt-40 pb-14 sm:pb-20">
            <motion.nav {...rise(0)} aria-label="Fil d'Ariane">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
                <li>
                  <Link to="/" className="glass-dark inline-flex min-h-9 items-center rounded-full px-3.5 text-white/85 hover:text-white">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link to="/conseils-sante" className="glass-dark inline-flex min-h-9 items-center rounded-full px-3.5 text-white/85 hover:text-white">
                    Conseils santé
                  </Link>
                </li>
                <li>
                  <span aria-current="page" className="inline-flex min-h-9 items-center rounded-full bg-white px-3.5 text-primary">
                    {post.category}
                  </span>
                </li>
              </ol>
            </motion.nav>
            <motion.h1
              {...rise(0.08)}
              className="mt-8 max-w-4xl text-[2.4rem] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-[4.4rem]"
            >
              {post.title}
            </motion.h1>
            <motion.p {...rise(0.16)} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              {post.excerpt}
            </motion.p>
            <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center gap-2.5 text-sm font-semibold">
              <span className="glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4">
                <CalendarDays className="size-4 text-mint" aria-hidden="true" />
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
              <span className="glass-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4">
                <Clock className="size-4 text-mint" aria-hidden="true" />
                {readingTime(post)} min de lecture
              </span>
            </motion.div>
          </div>
        </header>
      </div>

      <div className="container-site grid gap-12 py-16 sm:py-24 lg:grid-cols-[16rem_1fr] lg:gap-20 xl:grid-cols-[17rem_1fr]">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <nav aria-label="Sommaire" className="card-surface rounded-[1.75rem] p-5">
            <p className="px-2 text-xs font-extrabold tracking-[0.16em] text-muted-foreground uppercase">
              Sommaire
            </p>
            <ol className="mt-3 space-y-0.5">
              {headings.map((h, i) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className={cn(
                      "flex min-h-11 items-start gap-3 rounded-xl px-3 py-2.5 text-[0.9rem] leading-snug font-semibold transition-colors",
                      active === h.id
                        ? "bg-primary text-white"
                        : "text-foreground/75 hover:bg-mint/50 hover:text-primary",
                    )}
                  >
                    <span className={cn("tabular-nums", active === h.id ? "text-mint" : "text-pulse")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-5 hidden lg:block">
            <ShareButtons post={post} />
          </div>
        </aside>

        <article className="prose-article min-w-0 max-w-[46rem]">
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          <div className="mt-14 flex items-start gap-4 rounded-[1.75rem] bg-sand p-6 sm:p-7">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary hairline">
              <Info className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="font-bold text-foreground">Information importante.</strong> Cet
              article est fourni à titre informatif et général. Il ne remplace pas une consultation
              médicale et ne constitue ni un diagnostic, ni un avis thérapeutique. En cas
              d'urgence, appelez le 15 (SAMU) ou le 141.
            </p>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-primary/10 pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={btn({ variant: "primary", size: "lg" })}
              >
                <MessageCircle aria-hidden="true" />
                Prendre rendez-vous
              </a>
              <Link to="/conseils-sante" className={btn({ variant: "outline", size: "lg" })}>
                <ArrowLeft aria-hidden="true" />
                Tous les conseils
              </Link>
            </div>
            <div className="lg:hidden">
              <ShareButtons post={post} />
            </div>
          </div>
        </article>
      </div>

      <section aria-labelledby="related-posts" className="px-2.5 sm:px-3">
        <div className="rounded-[2rem] bg-sand py-20 sm:rounded-[2.5rem] sm:py-24">
          <div className="container-site">
            <SectionTitle id="related-posts" eyebrow="À lire aussi" title="Autres conseils santé" />
            <RevealGroup as="ul" className="mt-12 grid gap-4 md:grid-cols-2">
              {relatedPosts(post.slug).map((p) => (
                <RevealItem as="li" key={p.slug}>
                  <PostCard post={p} />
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
