import { Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";

import notFoundImg from "@/assets/images/404.jpg";
import { btn } from "@/components/site/button-styles";
import { EcgLine } from "@/components/site/EcgLine";
import { whatsappLink } from "@/config/site";

export function NotFound() {
  return (
    <div className="px-2.5 pt-2.5 sm:px-3 sm:pt-3">
      <section className="on-dark relative isolate flex min-h-[calc(100svh-1.5rem)] items-center overflow-hidden rounded-[2rem] bg-primary pt-32 pb-20 text-white sm:rounded-[2.5rem]">
        <img
          src={notFoundImg}
          alt=""
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,oklch(0.24_0.045_224/0.95),oklch(0.3_0.06_222/0.75))]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 opacity-40">
          <EcgLine immediate beats={3} duration={3.2} className="h-28" />
        </div>
        <div className="container-site">
          <p
            aria-hidden="true"
            className="text-[9rem] leading-none font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_oklch(1_0_0/0.4)] sm:text-[14rem]"
          >
            404
          </p>
          <div className="max-w-xl">
            <span className="eyebrow eyebrow-dark">Erreur 404</span>
            <h1 className="mt-6 text-4xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl">
              Page introuvable
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              La page que vous cherchez n'existe pas ou a été déplacée. Revenez à l'accueil ou
              contactez directement le cabinet.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/" className={btn({ variant: "light", size: "lg" })}>
                <ArrowLeft aria-hidden="true" />
                Retour à l'accueil
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={btn({ variant: "outlineLight", size: "lg" })}
              >
                <MessageCircle aria-hidden="true" />
                Contacter le cabinet
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
