import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaLayerGroup, FaRegFile } from "react-icons/fa6";
import { HomeFoundationGallery } from "@/components/HomeFoundationGallery";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/home-foundation">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { homeFoundationPage } = await getDictionary(lang);
  return { title: homeFoundationPage.title, description: homeFoundationPage.intro.slice(0, 155) };
}

function Divider() {
  return (
    <div className="mx-auto flex max-w-[1000px] items-center gap-3 text-neutral-500" aria-hidden="true">
      <span className="h-px flex-1 bg-neutral-700" />
      <FaLayerGroup className="size-5" />
      <span className="h-px flex-1 bg-neutral-700" />
    </div>
  );
}

export default async function HomeFoundationPage({ params }: PageProps<"/[lang]/home-foundation">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.homeFoundationPage;

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="bg-white px-4 pt-14 pb-20 font-sans">
        <div className="mx-auto max-w-[1100px]">
          <h1 className="sr-only">{t.title}</h1>
          <p className="enter text-center text-[18px] leading-[1.45] text-neutral-900 sm:text-[20px]">{t.intro}</p>
          <div className="enter [animation-delay:0.15s] mt-4 text-center">
            <a
              href={site.homeFoundationProfileUrl}
              className="inline-flex items-center gap-2 rounded bg-brand px-6 py-2.5 text-[16px] text-white transition-[background-color,translate] duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-brand-dark"
            >
              <FaRegFile aria-hidden />
              {t.profileButton}
            </a>
          </div>

          <div className="mt-6 mb-6">
            <Divider />
          </div>

          <HomeFoundationGallery tabs={t.tabs} labels={dict.common}>
            <div className="px-2 text-neutral-600 sm:px-5">
              <Reveal as="h2" className="text-[30px] font-bold text-[#17263f] sm:text-[38px]">{t.whatWeDoTitle}</Reveal>
              <p className="mt-2 max-w-[820px] text-[16px] leading-[1.75]">
                <RichText text={t.whatWeDoText} />
              </p>

              <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {t.services.map((s, i) => (
                  <Reveal as="article" delay={(i % 3) * 0.1} key={s.title} className="transition-[translate] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 rounded-xl border border-neutral-100 p-7 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    <h3 className="text-[20px] font-bold leading-[1.65] text-[#17263f]">{s.title}</h3>
                    <p className="mt-3 text-[14px] leading-[1.75]">{s.text}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-16 rounded-xl border-s-4 border-[#c9a45c] p-10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                <h2 className="text-[24px] font-bold text-[#17263f] sm:text-[28px]">{t.whyTitle}</h2>
                <ul className="mt-5 list-disc space-y-3 ps-12 text-[15px] marker:text-[#c9a45c]">
                  {t.why.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </HomeFoundationGallery>

          <div className="mt-24">
            <Divider />
          </div>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
