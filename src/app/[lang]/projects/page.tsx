import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/motion/Gallery";
import { Parallax } from "@/components/motion/Parallax";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { images } from "@/config/images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { projectsPage } = await getDictionary(lang);
  return { title: projectsPage.title };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.projectsPage;

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="bg-white pb-14">
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-b-[40px] px-4 py-10 text-center text-white">
          <Parallax>
            <Image src={images.projects.banner} alt="" fill preload unoptimized className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-[560px]">
            <h1 className="enter font-sans text-[32px] font-bold sm:text-[38px]">{t.title}</h1>
            <p className="enter [animation-delay:0.15s] mt-3 font-sans text-[16px] leading-[1.6]">{t.intro}</p>
          </div>
        </div>

        <h2 className="mt-8 px-4 text-center font-sans text-[32px] font-bold text-[#1d2a3a]">{t.galleryTitle}</h2>

        <Gallery
          sources={images.projects.gallery}
          alt={t.imageAlt}
          className="mx-auto mt-6 grid max-w-[1020px] grid-cols-2 gap-2.5 bg-[#eef2f8] p-2.5 md:grid-cols-3"
          frame="aspect-[3/2] rounded-xl bg-neutral-200"
          labels={dict.common}
        />
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
