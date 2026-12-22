"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaPhone, FaRegEnvelope, FaRegAddressCard, FaBars, FaXmark } from "react-icons/fa6";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { NavLink } from "@/lib/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  lang: string;
  nav: NavLink[];
  labels: { companyProfile: string; openMenu: string; closeMenu: string; mainMenu: string; logoAlt: string; language: string };
};

/** Orange top bar + black navigation bar, sticky together at the top of the page. */
export function SiteHeader({ lang, nav, labels }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const isActive = (href: string) => pathname === href || pathname === `${href}/`;

  return (
    <header className="sticky top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      {/* Shadow that fades in once the page is scrolled */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      {/* Top bar */}
      <div className="relative z-10 bg-brand/95 text-black">
        <div className="mx-auto flex h-[34px] max-w-[1170px] items-center justify-between gap-3 px-4 font-sans text-[15px] sm:text-base">
          <a href={site.phoneHref} className="flex items-center gap-3 hover:underline" dir="ltr">
            <FaPhone className="size-4 -scale-x-100" aria-hidden />
            <span>{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="hidden items-center gap-3 hover:underline sm:flex">
            <FaRegEnvelope className="size-[18px]" aria-hidden />
            <span>{site.email}</span>
          </a>
          <LanguageSwitcher lang={lang} label={labels.language} closeLabel={labels.closeMenu} />
        </div>
      </div>

      {/* Main navigation */}
      <div className="relative bg-black text-white">
        <div className="mx-auto flex h-[72px] max-w-[1170px] items-center justify-between px-4 lg:h-[90px]">
          <Link href={nav[0].href} className="shrink-0">
            <Image
              {...images.brand.logo}
              alt={labels.logoAlt}
              className={`h-14 w-auto transition-transform duration-300 motion-reduce:transition-none lg:h-[68px] ${scrolled ? "scale-90" : ""}`}
              preload
            />
          </Link>

          <nav className="hidden lg:block" aria-label={labels.mainMenu}>
            <ul className="flex items-center gap-[34px] font-serif text-[16px] font-semibold">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={`group relative block py-1 transition-colors duration-300 hover:text-nav-active ${isActive(item.href) ? "text-nav-active" : ""}`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-nav-active transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right ${isActive(item.href) ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.companyProfileUrl}
              className="hidden items-center gap-1 rounded-md bg-brand px-3 py-2 font-serif text-[16px] font-medium uppercase text-black transition-colors hover:bg-brand-dark sm:flex lg:py-[9px]"
            >
              <FaRegAddressCard className="size-4" aria-hidden />
              {labels.companyProfile}
            </a>
            <button
              type="button"
              className="p-2 text-2xl lg:hidden"
              aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="absolute inset-x-0 top-full max-h-[calc(100svh-106px)] overflow-y-auto border-t border-white/10 bg-black lg:hidden"
            aria-label={labels.mainMenu}
            initial={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(-12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(-12px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ul className="mx-auto max-w-[1170px] px-4 py-2 font-serif text-[17px] font-semibold">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block border-b border-white/10 py-3 ${isActive(item.href) ? "text-nav-active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="py-3 sm:hidden">
                <a
                  href={site.companyProfileUrl}
                  className="inline-flex items-center gap-1 rounded-md bg-brand px-3 py-2 uppercase text-black"
                >
                  <FaRegAddressCard className="size-4" aria-hidden />
                  {labels.companyProfile}
                </a>
              </li>
              <li className="pb-3 sm:hidden">
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 font-sans text-sm font-normal">
                  <FaRegEnvelope aria-hidden /> {site.email}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
        </AnimatePresence>
      </div>
    </header>
  );
}
