import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { images } from "@/config/images";

type Props = { title: string; homeLabel: string; homeHref: string; current: string };

/** Photo banner with title and breadcrumb (About and Services pages). */
export function PageBanner({ title, homeLabel, homeHref, current }: Props) {
  return (
    <div className="relative flex h-[316px] items-center justify-center overflow-hidden rounded-b-3xl px-4 pb-10 text-center text-white">
      <Parallax>
        <Image src={images.serviceBanner} alt="" fill preload unoptimized className="object-cover object-[center_35%]" />
      </Parallax>
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative">
        <h1 className="enter font-sans text-[31px] font-bold">{title}</h1>
        <p className="enter [animation-delay:0.15s] mt-1 font-sans text-[16px]">
          <Link href={homeHref} className="text-brand hover:underline">
            {homeLabel}
          </Link>{" "}
          – {current}
        </p>
      </div>
    </div>
  );
}
