import { Parallax } from "@/components/motion/Parallax";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section className="relative flex min-h-[520px] max-h-[900px] items-end overflow-hidden bg-neutral-800 text-white h-[calc(100svh-106px)] lg:h-[calc(100svh-124px)]">
      <Parallax>
        <video
          className="absolute inset-0 size-full object-cover"
          src={images.hero.video}
          poster={images.hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </Parallax>
      {/* Same overlay as the original site: black, 40%, multiply */}
      <div className="absolute inset-0 bg-black opacity-40 mix-blend-multiply" />

      <div className="relative mx-auto w-full max-w-[1170px] px-4 pb-10 lg:pb-14">
        <div className="border-s-4 border-dashed border-neutral-900/80 ps-1 sm:ps-2">
          <h1 className="font-display font-bold uppercase leading-[1.05] tracking-tight text-[34px] sm:text-5xl lg:text-[58px]">
            <span className="enter block [font-variant:small-caps] normal-case">{t.lineOne}</span>
            <span className="enter block [animation-delay:0.15s]">{t.lineTwo}</span>
          </h1>
          <p className="enter [animation-delay:0.3s] mt-3 font-serif text-xl leading-snug sm:text-2xl lg:text-[34px]">{t.subtitle}</p>
        </div>
      </div>
    </section>
  );
}
