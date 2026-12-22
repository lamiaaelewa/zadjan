import Image from "next/image";
import { FaCircleCheck, FaRegEnvelope } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const galleryShape = [
  "h-[260px] sm:h-[360px]", // shortest, sits lowest
  "h-[300px] sm:h-[420px]",
  "h-[340px] sm:h-[480px]", // tallest
];

export function AboutIntro({ t }: { t: Dictionary["about"] }) {
  return (
    <section
      className="relative overflow-hidden bg-white py-14 lg:py-9"
      style={{
        // Faint architectural line pattern standing in for the sketch background.
        backgroundImage:
          "repeating-linear-gradient(115deg, rgba(0,0,0,0.035) 0 1px, transparent 1px 46px), repeating-linear-gradient(35deg, rgba(0,0,0,0.03) 0 1px, transparent 1px 60px)",
      }}
    >
      <div className="mx-auto grid max-w-[1170px] items-center gap-10 px-4 lg:grid-cols-[440px_1fr] lg:gap-20">
        <Reveal from="start">
          <div className="flex items-center gap-6 font-sans text-[16px] text-neutral-600">
            <span className="dash-rule w-20 text-neutral-500 sm:w-[140px]" />
            <span className="whitespace-nowrap">{t.eyebrow}</span>
            <span className="dash-rule w-20 text-neutral-500 sm:w-[140px]" />
          </div>

          <h2 className="mt-8 font-sans text-[22px] font-bold leading-snug text-brand-text sm:text-[24px]">{t.title}</h2>

          <p className="mt-3 font-serif text-[17px] leading-[1.35] text-navy sm:text-[18px]">{t.text}</p>

          <ul className="mt-7 space-y-2 font-serif text-[17px] text-neutral-600">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <FaCircleCheck className="size-[15px] shrink-0 text-neutral-900" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${site.email}`}
            className="ms-6 mt-12 inline-flex items-center gap-3 font-sans text-[16px] text-neutral-700 hover:text-brand-text"
          >
            <FaRegEnvelope className="size-6 text-neutral-900" aria-hidden />
            {site.email}
          </a>
        </Reveal>

        <div className="grid grid-cols-3 items-end gap-1.5">
          {images.about.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.12} className={`group relative overflow-hidden rounded ${galleryShape[i]}`}>
              {/* unoptimized: serve the original file, with no resizing or recompression */}
              <Image src={src} alt="" fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
