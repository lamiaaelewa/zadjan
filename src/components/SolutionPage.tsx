import { ContactSection } from "@/components/ContactSection";
import { Gallery } from "@/components/motion/Gallery";
import { Reveal } from "@/components/motion/Reveal";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buildNav } from "@/lib/routes";

type Props = {
  lang: string;
  dict: Dictionary;
  /** Text of this solution. */
  t: Dictionary["internationalEvents"];
  gallery: readonly string[];
  projects: readonly string[];
};

/** Layout of a "Comprehensive Solutions" detail page. */
export function SolutionPage({ lang, dict, t, gallery, projects }: Props) {
  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="bg-white px-4 pt-8 font-sans text-neutral-800">
        {/* Banner with curved bottom edge */}
        <div className="relative mx-auto flex h-[190px] max-w-[1140px] items-center justify-center bg-gradient-to-br from-[#222222] to-[#f2b863] px-4 text-center">
          <h1 className="enter text-[22px] font-bold text-white sm:text-[25px]">{t.title}</h1>
          <svg className="absolute inset-x-0 -bottom-px h-5 w-full text-white" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 Q500 40 1000 0 V20 H0 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="mx-auto mt-5 max-w-[1116px] rounded-lg border border-[#f3d9a4] pb-14">
          <h2 className="enter [animation-delay:0.15s] border-b border-dashed border-[#f3d9a4] px-3 py-3 text-[24px] font-bold leading-tight text-neutral-900 sm:text-[28px]">
            {t.heading}
          </h2>

          <div className="px-3">
            <p className="enter [animation-delay:0.25s] mt-5 text-[17px] leading-[1.75]">{t.intro}</p>
            <Reveal as="h3" className="mt-7 text-[22px] font-bold text-neutral-900">{t.includeTitle}</Reveal>
            <Reveal as="p" className="mt-7 text-[16px] leading-[1.75] whitespace-pre-wrap">{t.includeText}</Reveal>

            <Gallery sources={gallery} alt={t.title} columns={2} className="mt-8 grid gap-5 sm:grid-cols-2" frame="aspect-[3/2] rounded-lg border-2 border-[#f3d9a4]" labels={dict.common} />

            <Reveal as="h3" className="mt-9 text-[24px] font-bold text-neutral-900">{dict.projectsDelivered.title}</Reveal>
            <Reveal as="p" className="mt-4 text-[17px] leading-[1.75]">{dict.projectsDelivered.text}</Reveal>

            <Gallery sources={projects} alt={dict.projectsDelivered.title} className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3" frame="aspect-[218/147] rounded-lg border-2 border-[#f3d9a4]" labels={dict.common} />

            <ContactSection t={dict.contactSection} />
          </div>
        </div>
        <div className="-mx-4 mt-12 h-14 bg-[#f0f5fa]" />
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
