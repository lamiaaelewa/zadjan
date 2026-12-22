import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { RichText } from "@/components/RichText";
import { ShapeDivider } from "@/components/ShapeDivider";

export function Vision2030({ t, logoAlt }: { t: Dictionary["vision2030"]; logoAlt: string }) {
  return (
    <section className="bg-white pb-24">
      <div className="relative mt-[66px] overflow-hidden bg-[#06180f] py-14 text-white">
        <Image src={images.vision2030Background} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#04140c]/95 via-[#062014]/85 to-[#0b2a1c]/60" />
        <ShapeDivider position="top" height={20} />

        <div className="relative mx-auto grid max-w-[1300px] items-center gap-10 px-4 lg:grid-cols-[180px_1fr_200px] lg:gap-12">
          <Reveal from="start" className="flex justify-center">
            <Image {...images.brand.logo} alt={logoAlt} className="h-auto w-36 lg:w-[150px]" />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-[34px] font-bold text-[#e0962f] sm:text-[40px]">{t.title}</h2>
            <div className="mt-4 space-y-6 text-justify font-serif text-[16px] leading-[1.3] sm:text-[17px]">
              {t.paragraphs.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal from="end" delay={0.2} className="flex justify-center">
            <Image {...images.brand.vision2030Logo} alt={t.logoAlt} unoptimized className="h-auto w-44 lg:w-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
