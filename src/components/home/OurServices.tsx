import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { contractingHref, eventHref, exhibitionHref } from "@/lib/routes";

export function OurServices({ t, lang }: { t: Dictionary["services"]; lang: string }) {
  return (
    <section id="services" className="bg-white pt-10 pb-16">
      <div className="mx-auto max-w-[1170px] px-4">
        <Reveal className="flex items-center justify-center gap-6 text-neutral-600">
          <span className="dash-rule w-16 sm:w-32" />
          <h2 className="font-condensed text-[26px] font-bold uppercase tracking-wide">{t.eyebrow}</h2>
          <span className="dash-rule w-16 sm:w-32" />
        </Reveal>
        <Reveal as="p" delay={0.1} className="mx-auto mt-6 max-w-[520px] text-center font-condensed text-[17px] font-bold uppercase leading-snug text-neutral-900">
          {t.subtitle}
        </Reveal>

        <div className="mt-14 grid justify-center gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[55px]">
          {t.items.map((item, i) => (
            <Reveal
              as="article"
              delay={i * 0.12}
              key={item.title}
              className="group transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl motion-reduce:hover:translate-y-0 mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-[5px] border-2 border-card-dark bg-card-dark"
            >
              <div className="relative aspect-[318/280] overflow-hidden bg-neutral-200">
                <Image src={images.services[i]} alt={item.title} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col items-center px-5 pt-3 pb-5 text-center">
                <h3 className="font-sans text-[19px] font-bold text-brand">{item.title}</h3>
                <p className="mt-3 flex-1 font-serif text-[16px] font-medium leading-[1.25] text-white">{item.text}</p>
                <Link
                  href={[contractingHref(lang), exhibitionHref(lang), eventHref(lang)][i]}
                  className="hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 mt-5 rounded-[3px] border-2 border-brand-dark bg-card-dark px-6 py-2 font-sans text-[16px] text-white transition-[color,background-color,translate] duration-300 hover:bg-brand hover:text-black"
                >
                  {t.detailsButton}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
