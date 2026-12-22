import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { images } from "@/config/images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav, localHref } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { aboutPage } = await getDictionary(lang);
  return { title: aboutPage.title };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.aboutPage;

  const paragraphs = (list: string[]) =>
    list.map((p) => (
      <p key={p}>
        <RichText text={p} />
      </p>
    ));

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="bg-white pb-20 lg:pb-32">
        <PageBanner title={t.title} homeLabel={t.breadcrumbHome} homeHref={localHref(lang, "home")} current={t.title} />

        <div className="mx-auto mt-4 grid max-w-[1170px] items-start gap-9 px-4 lg:grid-cols-2">
          <Reveal as="section" from="start" className="text-[#54595f]">
            <h2 className="flex items-center gap-2 font-condensed text-[32px] font-bold uppercase">
              <span aria-hidden>🌍</span> {t.valuesTitle}
            </h2>
            <p className="mt-3 text-justify font-serif text-[16px] leading-[1.3]">{t.valuesIntro}</p>

            <ul className="mt-7 space-y-2.5">
              {t.values.map((v, i) => (
                <Reveal as="li" delay={i * 0.1} key={v.title} className="transition-[translate] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 rounded-md border border-[#3a4356] px-8 py-7 shadow-[0_0_20px_rgba(0,0,0,0.05)]">
                  <h3 className="flex items-center gap-2 font-serif text-[22px] font-semibold">
                    <span aria-hidden className="text-[18px]">{v.icon}</span> {v.title}
                  </h3>
                  <p className="mt-2 text-justify font-serif text-[16px] leading-[1.3]">{v.text}</p>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" from="end" className="rounded-xl bg-[#54595f] px-7 pt-6 pb-12 font-serif text-[16px] leading-[1.6] text-white shadow-lg">
            <Image {...images.brand.logo} alt={dict.common.logoAlt} className="mx-auto h-auto w-full max-w-[300px]" />
            <div className="mt-4 space-y-6 text-justify">{paragraphs(t.company)}</div>
            <div className="mt-20 space-y-6 text-justify">{paragraphs(t.vision)}</div>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-[1170px] items-center gap-9 px-4 lg:mt-28 lg:grid-cols-2">
          <Reveal from="start">
            <Image {...images.aboutMessage} alt="" unoptimized className="h-auto w-full" />
          </Reveal>
          <Reveal as="section" from="end" className="rounded-3xl border border-neutral-500 px-4 pt-4 pb-10">
            <h2 className="font-sans text-[29px] font-bold text-[#1d2a3a]">{t.messageTitle}</h2>
            <div className="mt-5 space-y-6 text-justify font-serif text-[17px] leading-[1.5] text-neutral-500">
              {paragraphs(t.message)}
            </div>
          </Reveal>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
