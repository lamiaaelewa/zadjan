import Image from "next/image";
import Link from "next/link";
import {
  FaXTwitter,
  FaInstagram,
  FaSnapchat,
  FaFacebook,
  FaRegFile,
  FaEnvelope,
  FaLocationDot,
  FaChevronRight,
} from "react-icons/fa6";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { contractingHref, eventHref, exhibitionHref, localHref, type RouteKey } from "@/lib/routes";

const socials = [
  { href: site.social.twitter, label: "X (Twitter)", Icon: FaXTwitter },
  { href: site.social.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.social.snapchat, label: "Snapchat", Icon: FaSnapchat },
  { href: site.social.facebook, label: "Facebook", Icon: FaFacebook },
];

/** Footer "Our Services" links, in dictionary order. */
const serviceLinks: RouteKey[] = ["services", "services", "services", "homeFoundation"];
const infoLinks: RouteKey[] = ["home", "about", "services", "projects", "homeFoundation", "contact"];

export function SiteFooter({ t, lang, logoAlt }: { t: Dictionary["footer"]; lang: string; logoAlt: string }) {
  const [beforeYear, afterYear] = t.copyright.split("{year}");

  return (
    <footer className="border-t-2 border-neutral-400 bg-black font-serif text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[290px_1fr_200px_285px] lg:gap-8">
        <Reveal>
          <Image {...images.brand.logo} alt={logoAlt} className="h-auto w-[92px]" />
          <p className="mt-2 text-justify text-[15px] leading-[1.35]">{t.about}</p>
          <ul className="mt-8 flex gap-2.5">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex size-[28px] items-center justify-center rounded-sm bg-[#e8962f] text-black transition-colors hover:bg-white"
                >
                  <Icon className="size-[17px]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:ps-5">
          <h2 className="text-[19px]">{t.servicesTitle}</h2>
          <ul className="mt-5 space-y-[13px] text-[15px]">
            {t.services.map((label, i) => (
              <li key={label}>
                <Link href={[contractingHref(lang), eventHref(lang), exhibitionHref(lang)][i] ?? localHref(lang, serviceLinks[i])} className="flex items-center gap-2.5 hover:text-brand">
                  <span className="size-[11px] rounded-full border-2 border-brand border-t-transparent" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h2 className="text-[19px]">{t.infoTitle}</h2>
          <ul className="mt-5 space-y-[13px] text-[15px]">
            {infoLinks.map((key) => (
              <li key={key}>
                <Link href={localHref(lang, key)} className="flex items-center gap-3 hover:text-brand">
                  <FaChevronRight className="size-2.5 text-brand rtl:rotate-180" aria-hidden />
                  {t.info[key]}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={site.companyProfileUrl}
            className="flex items-center justify-center gap-2 bg-profile-brown py-2.5 text-[15px] transition-colors hover:bg-brand hover:text-black"
          >
            <FaRegFile aria-hidden />
            {t.companyProfile}
          </a>
          <iframe
            src={`${site.mapEmbedUrl}&hl=${t.mapLanguage}`}
            title={t.mapTitle}
            className="mt-2.5 h-[126px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={`mailto:${site.email}`} className="mt-3 flex items-center gap-3 text-[15px] hover:text-brand">
            <FaEnvelope className="text-brand" aria-hidden />
            {site.email}
          </a>
          <p className="mt-3 flex items-center gap-3 text-[15px]">
            <FaLocationDot className="text-brand" aria-hidden />
            {t.location}
          </p>
        </Reveal>
      </div>

      <div className="bg-footer-bar">
        {/* Phones: centred, with side room that the floating WhatsApp button cannot reach into. */}
        <div className="mx-auto flex max-w-[1170px] flex-col items-center gap-1 px-20 py-2.5 text-center text-[15px] sm:flex-row sm:justify-between sm:gap-4 sm:px-4 sm:text-start">
          <p className="font-bold">
            {beforeYear}
            <CopyrightYear buildYear={new Date().getFullYear()} />
            {afterYear}
          </p>
          {/* The company that made the website. */}
          <span lang="en" className="shrink-0 font-semibold tracking-[0.15em]! text-white transition-colors hover:text-brand">
            lacura
          </span>
        </div>
      </div>
    </footer>
  );
}
