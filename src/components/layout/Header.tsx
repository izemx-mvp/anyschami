import { Link, useRouterState } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import logo from "@/assets/logo.png";
import logoWhite from "@/assets/logo-white.png";
import { EcgLine } from "@/components/site/EcgLine";
import { OpenBadge } from "@/components/site/OpenBadge";
import { hoursRows, navItems, site, whatsappLink } from "@/config/site";
import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

function TodayHours() {
  const status = useOpenStatus();
  if (!status) return <span>Lun – Sam</span>;
  const row = hoursRows().find((r) => r.days.includes(status.today));
  return <span>Aujourd'hui : {row?.value ?? "Fermé"}</span>;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Island turns solid after a few px; hides when scrolling down, returns when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (reduce) return;
    setHidden(y > 320 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const phone = site.phones[0];
  // Utility bar only above light heroes (home + service pages), never over dark image headers.
  const lightHero = pathname === "/" || /^\/soins\/[^/]+$/.test(pathname);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[70] rounded-full bg-primary px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>

      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Utility bar (desktop, top of page only) */}
        <div
          className={cn(
            "hidden overflow-hidden transition-[max-height,opacity] duration-500 lg:block",
            scrolled || open || !lightHero ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <div className="container-site flex items-center justify-between py-2.5 text-[0.8rem] font-medium text-foreground/70">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                {site.address.street}, {site.address.city}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-primary" aria-hidden="true" />
                <TodayHours />
              </span>
            </div>
            <a
              href={`tel:${phone.tel}`}
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {phone.display}
            </a>
          </div>
        </div>

        {/* Island */}
        <div className={cn("px-3 pt-3 lg:px-6", lightHero && !scrolled && !open ? "lg:pt-1" : "lg:pt-4")}>
          <div
            className={cn(
              "mx-auto flex max-w-[78rem] items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 transition-[background-color,box-shadow,backdrop-filter] duration-500 sm:pl-6",
              open
                ? "bg-transparent"
                : scrolled
                  ? "glass shadow-[inset_0_0_0_1px_oklch(0.387_0.064_220.1/0.08),0_18px_40px_-22px_oklch(0.387_0.064_220.1/0.45)]"
                  : "bg-white/80 shadow-[inset_0_0_0_1px_oklch(0.387_0.064_220.1/0.07),0_10px_30px_-24px_oklch(0.387_0.064_220.1/0.4)] backdrop-blur-md",
            )}
          >
            <Link
              to="/"
              className="relative z-10 flex shrink-0 items-center rounded-lg"
              aria-label={`${site.name} — Accueil`}
            >
              <img
                src={open ? logoWhite : logo}
                alt=""
                width={1188}
                height={268}
                className="h-8 w-auto sm:h-9"
              />
            </Link>

            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 rounded-full bg-primary/[0.04] p-1">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      className="relative inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.88rem] font-semibold text-foreground/70 transition-colors hover:text-primary data-[status=active]:text-white xl:px-4"
                    >
                      {({ isActive }) => (
                        <>
                          {isActive ? (
                            <motion.span
                              layoutId="nav-pill"
                              aria-hidden="true"
                              className="absolute inset-0 -z-0 rounded-full bg-primary shadow-[0_8px_20px_-10px_oklch(0.387_0.064_220.1/0.9)]"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            />
                          ) : null}
                          <span className="relative">{item.label}</span>
                        </>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative z-10 flex items-center gap-2">
              <OpenBadge className="hidden text-xs xl:inline-flex" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group hidden min-h-11 items-center gap-2 rounded-full bg-primary py-1.5 pr-1.5 pl-5 text-sm font-semibold text-white transition-colors hover:bg-[oklch(0.33_0.06_220)] sm:inline-flex",
                  open && "sm:hidden",
                )}
              >
                Rendez-vous
                <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="menu-mobile"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                className={cn(
                  "flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
                  open ? "bg-white text-primary" : "bg-primary/[0.06] text-primary",
                )}
              >
                {open ? (
                  <X className="size-5.5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark teal-surface fixed inset-0 z-40 flex flex-col overflow-y-auto px-5 pt-24 pb-8 text-white sm:px-8 lg:hidden"
            initial={reduce ? { opacity: 1 } : { clipPath: "circle(0% at 92% 4%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at 92% 4%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[42%] opacity-25">
              <EcgLine beats={3} immediate delay={0.3} className="h-20" />
            </div>
            <motion.ul
              className="relative flex flex-col"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: 0.18 } },
              }}
            >
              {navItems.map((item, i) => (
                <motion.li
                  key={item.to}
                  variants={{
                    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="border-b border-white/10"
                >
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    className="group flex min-h-[4.25rem] items-center gap-4 py-2 text-[2rem] font-extrabold tracking-tight text-white/80 data-[status=active]:text-white"
                  >
                    <span className="w-8 text-sm font-bold text-mint/80 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <ArrowUpRight
                      className="size-6 text-white/40 transition-transform group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="relative mt-auto grid gap-3 pt-10"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <OpenBadge tone="dark" />
                <span className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-white/85">
                  <Clock className="size-3.5" aria-hidden="true" />
                  <TodayHours />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {site.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:${p.tel}`}
                    className="glass-dark flex min-h-16 flex-col justify-center rounded-2xl px-4 transition-colors hover:bg-white/15"
                  >
                    <span className="text-[0.68rem] font-bold tracking-wider text-mint uppercase">
                      Appeler
                    </span>
                    <span className="text-base font-bold tabular-nums">{p.display}</span>
                  </a>
                ))}
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white text-base font-bold text-primary transition-colors hover:bg-mint"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Prendre rendez-vous sur WhatsApp
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
