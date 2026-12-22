import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { boothIndustryHref, theatresHref, eventPlanningHref, groupActivitiesHref, avSystemHref, hospitalityHref, ledScreensHref, eventOpeningsHref, exhibitionConferencesHref, internationalEventsHref, seminarsHref, standProductionHref } from "@/lib/routes";

export function Solutions({ t, lang }: { t: Dictionary["solutions"]; lang: string }) {
  /** Detail pages, in the same order as the cards. */
  const pages = [
    internationalEventsHref(lang),
    seminarsHref(lang),
    exhibitionConferencesHref(lang),
    boothIndustryHref(lang),
    standProductionHref(lang),
    eventOpeningsHref(lang),
    ledScreensHref(lang),
    avSystemHref(lang),
    hospitalityHref(lang),
    groupActivitiesHref(lang),
    theatresHref(lang),
    eventPlanningHref(lang),
  ];

  return (
    <section className="bg-white pt-4 pb-16">
      <div className="mx-auto max-w-[1170px] px-4">
        <Reveal as="h2" className="text-center font-sans text-[28px] font-bold text-neutral-800 sm:text-[36px]">{t.title}</Reveal>
        <Reveal as="p" delay={0.1} className="mx-auto mt-4 max-w-[660px] text-center font-sans text-[16px] leading-[1.7] text-neutral-800">
          {t.subtitle}
        </Reveal>

        <div className="mt-9 grid items-start gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((title, i) => (
            <Reveal as="article" key={title} delay={(i % 3) * 0.1} className="group transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lg motion-reduce:hover:translate-y-0 relative rounded-md border border-[#f5e9c8] bg-white p-1.5 shadow-[0_0_6px_rgba(0,0,0,0.03)]">
              <div className="relative aspect-[358/250] overflow-hidden rounded-lg bg-neutral-200">
                <Image
                  src={images.solutions[i].src}
                  style={{ objectPosition: images.solutions[i].position }}
                  unoptimized
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="px-2 pt-4 pb-2 text-center font-sans text-[17px] uppercase leading-[1.3] text-neutral-900">{title}</h3>
              {pages[i] && <Link href={pages[i]} aria-label={title} className="absolute inset-0 z-10" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
