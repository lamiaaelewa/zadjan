import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { PeakIcon } from "@/components/icons";
import { ShapeDivider } from "@/components/ShapeDivider";

export function WhyChooseUs({ t }: { t: Dictionary["whyChooseUs"] }) {
  return (
    <section className="relative overflow-hidden bg-neutral-800 pt-16 pb-28 text-white">
      <Image src={images.whyChooseUsBackground} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[#2a2a2a]/85" />

      <div className="relative mx-auto max-w-[1200px] px-4">
        <Reveal as="h2" className="text-center font-sans text-[28px] sm:text-[32px]">{t.title}</Reveal>

        <ol className="mt-6 space-y-7 font-sans text-[16px] sm:text-[17px]">
          {t.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={0.08 * i}>
              <p className="font-bold">
                {i + 1}. {item.title}
              </p>
              <p className="mt-1">{item.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.cards.map((card, i) => (
            <Reveal
              delay={i * 0.12}
              key={card.title}
              className="transition-[translate] duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 flex min-h-[220px] flex-col items-center justify-center rounded-xl border-2 border-[#7a5a3c] px-6 py-7 text-center"
            >
              <PeakIcon className="h-8 w-10" />
              <h3 className="mt-3 font-condensed text-[24px] font-bold">{card.title}</h3>
              <p className="mt-2 font-serif text-[16px] font-semibold leading-[1.3]">{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <ShapeDivider position="bottom" height={30} />
    </section>
  );
}
