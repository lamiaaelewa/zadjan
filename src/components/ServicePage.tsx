import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buildNav, contractingHref, eventHref, exhibitionHref, localHref } from "@/lib/routes";

type Props = {
  lang: string;
  dict: Dictionary;
  /** Title, intro and sections of this service. */
  t: Dictionary["contracting"];
  /** Draw the thin rule between the intro and the first section. */
  divider?: boolean;
};

/** Layout shared by the service detail pages. */
export function ServicePage({ lang, dict, t, divider = false }: Props) {
  /** Sidebar links, same order as dict.serviceSidebar.items. */
  const sidebarHrefs = [
    contractingHref(lang),
    eventHref(lang),
    exhibitionHref(lang),
    localHref(lang, "homeFoundation"),
  ];

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="bg-white pb-20">
        {/* Banner */}
        <div className="relative flex h-[316px] items-center justify-center overflow-hidden rounded-ee-2xl px-4 pb-10 text-center text-white">
          <Parallax>
            <Image src={images.serviceBanner} alt="" fill preload unoptimized className="object-cover object-[center_35%]" />
          </Parallax>
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative">
            <h1 className="enter font-sans text-[26px] font-bold sm:text-[31px]">{t.title}</h1>
            <p className="enter [animation-delay:0.15s] mt-1 font-sans text-[16px]">
              <Link href={localHref(lang, "services")} className="text-nav-active hover:underline">
                {t.breadcrumbParent}
              </Link>{" "}
              -{t.title}
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1170px] gap-10 px-4 lg:grid-cols-[1fr_284px] lg:gap-9">
          {/* Article: overlaps the banner */}
          <article className="relative -mt-[60px] rounded-se-lg rounded-ss-lg bg-white px-4 pt-12 sm:-mt-[100px] sm:px-12">
            <p className="enter [animation-delay:0.25s] font-serif text-[18px] leading-[1.2] text-neutral-800 sm:text-[19px]">{t.intro}</p>

            <div className={`mt-11 pt-1 ${divider ? "border-t border-neutral-300" : ""}`}>
              {t.sections.map((section) => (
                <Reveal as="section" key={section.title} className="mt-3 first:mt-0">
                  <h2 className="font-sans text-[23px] font-bold text-[#1d2a3a] sm:text-[24px]">{section.title}</h2>
                  <p className="mt-5 pb-5 font-sans text-[14px] leading-[1.65] text-neutral-800">
                    <RichText text={section.text} />
                  </p>
                </Reveal>
              ))}
            </div>
          </article>

          <Reveal as="aside" from="end" className="lg:pt-14">
            <h2 className="font-serif text-[19px]">{dict.serviceSidebar.title}</h2>
            <ul className="mt-5 space-y-4 rounded border-2 border-[#2b3550] p-5 font-serif text-[15px]">
              {dict.serviceSidebar.items.map((label, i) => (
                <li key={label}>
                  <Link href={sidebarHrefs[i]} className="flex items-center gap-2.5 transition-[color,translate] duration-300 hover:translate-x-1 hover:text-brand motion-reduce:hover:translate-x-0 rtl:hover:-translate-x-1">
                    <span className="size-[11px] shrink-0 rounded-full border-2 border-neutral-700 border-t-transparent" aria-hidden />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
