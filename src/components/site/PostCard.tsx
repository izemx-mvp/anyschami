import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";

import { formatPostDate, readingTime, type Post } from "@/data/posts";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  className?: string;
  /** "feature" = large horizontal card, "compact" = small horizontal row. */
  variant?: "default" | "feature" | "compact";
}

function Meta({ post, light = false }: { post: Post; light?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 text-xs font-semibold",
        light ? "text-white/75" : "text-muted-foreground",
      )}
    >
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden="true" />
        {readingTime(post)} min
      </span>
    </div>
  );
}

export function PostCard({ post, className, variant = "default" }: PostCardProps) {
  if (variant === "feature") {
    return (
      <Link
        to="/conseils-sante/$slug"
        params={{ slug: post.slug }}
        className={cn(
          "group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white sm:p-10",
          className,
        )}
      >
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[oklch(0.22_0.045_224/0.95)] via-[oklch(0.28_0.05_222/0.45)] to-[oklch(0.28_0.05_222/0.05)]"
        />
        <span className="absolute top-6 left-6 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-primary sm:top-8 sm:left-8">
          {post.category}
        </span>
        <span className="absolute top-6 right-6 glass-dark rounded-full px-3.5 py-1.5 text-xs font-bold sm:top-8 sm:right-8">
          À la une
        </span>
        <Meta post={post} light />
        <h3 className="mt-4 max-w-2xl text-[1.75rem] leading-[1.1] font-extrabold tracking-tight sm:text-[2.4rem]">
          {post.title}
        </h3>
        <p className="mt-4 line-clamp-2 max-w-xl text-[0.98rem] leading-relaxed text-white/80">
          {post.excerpt}
        </p>
        <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white py-2 pr-2 pl-5 text-sm font-bold text-primary">
          Lire l'article
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        to="/conseils-sante/$slug"
        params={{ slug: post.slug }}
        className={cn(
          "group card-surface flex gap-4 rounded-[1.75rem] p-2.5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:gap-5",
          className,
        )}
      >
        <div className="relative w-32 shrink-0 overflow-hidden rounded-[1.35rem] sm:w-44">
          <img
            src={post.image}
            alt={post.imageAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1000ms] group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col py-2 pr-3">
          <span className="w-fit rounded-full bg-mint/70 px-2.5 py-0.5 text-[0.68rem] font-bold text-primary">
            {post.category}
          </span>
          <h3 className="mt-2.5 line-clamp-2 text-base leading-snug font-bold tracking-tight text-foreground sm:text-lg">
            {post.title}
          </h3>
          <div className="mt-auto pt-3">
            <Meta post={post} />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/conseils-sante/$slug"
      params={{ slug: post.slug }}
      className={cn(
        "group card-surface flex h-full flex-col rounded-[1.75rem] p-2.5 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem]">
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[0.7rem] font-bold text-primary backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3.5">
        <Meta post={post} />
        <h3 className="mt-3 text-xl leading-snug font-bold tracking-tight text-foreground">
          {post.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
          Lire l'article
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
