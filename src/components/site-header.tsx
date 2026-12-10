"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "cn";
import { PreferenceToggles } from "@/components/preference-toggles";
import { useMessages } from "@/content/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const t = useMessages();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !open;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/service", label: t.nav.services },
    { href: "/work", label: t.nav.work },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ] as const;

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="bg-primary-container fixed top-3 left-3 z-[70] -translate-y-20 rounded-full px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          overHero
            ? "bg-transparent"
            : "bg-surface/85 border-b border-outline-variant/30 shadow-[0_1px_12px_rgba(6,20,14,0.06)] backdrop-blur-xl",
        )}
      >
        <motion.div
          aria-hidden
          className="absolute right-0 bottom-0 left-0 h-0.5 origin-left bg-gradient-to-r from-[var(--brand-green)] via-emerald-400 to-[var(--brand-red)]"
          style={{ scaleX: progress }}
        />
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-margin-desktop">
          <Link
            href="/"
            aria-label={t.company.name}
            className="group flex shrink-0 items-center bg-transparent transition-transform duration-300 hover:scale-[1.02]"
          >
            <Image
              src="/logo_deshbangla.png"
              alt={t.company.name}
              width={656}
              height={134}
              priority
              className="h-9 w-auto sm:h-12"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    overHero
                      ? active
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                      : active
                        ? "text-primary-container dark:text-primary"
                        : "text-on-surface-variant hover:text-on-surface",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full",
                        overHero ? "bg-white/12" : "bg-primary-container/10",
                      )}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <PreferenceToggles inverted={overHero} />
            </div>
            <Link
              href="/contact"
              className={cn(
                "group hidden h-10 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-medium transition-all duration-200 sm:inline-flex",
                overHero
                  ? "bg-white text-primary-container hover:bg-white/90"
                  : "bg-primary-container text-white shadow-md shadow-primary-container/20 hover:bg-primary",
              )}
            >
              {t.nav.cta}
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpenPath(open ? null : pathname)}
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                overHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border-outline-variant/50 bg-surface-container-low text-on-surface hover:bg-surface-container",
              )}
            >
              {open ? (
                <X className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu className="size-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-surface overflow-hidden border-t border-outline-variant/30 lg:hidden"
            >
              <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-margin-desktop py-4">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpenPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors",
                          active
                            ? "bg-primary-container/10 text-primary-container dark:text-primary"
                            : "text-on-surface hover:bg-surface-container-low",
                        )}
                      >
                        {link.label}
                        <ArrowRight className="size-4 opacity-50" strokeWidth={1.75} />
                      </Link>
                    </motion.li>
                  );
                })}
                <li className="flex justify-center pt-3 sm:hidden">
                  <PreferenceToggles />
                </li>
                <li className="pt-2">
                  <Link
                    href="/contact"
                    onClick={() => setOpenPath(null)}
                    className="bg-primary-container flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium text-white"
                  >
                    {t.nav.cta}
                    <ArrowRight className="size-4" strokeWidth={1.75} />
                  </Link>
                </li>
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
