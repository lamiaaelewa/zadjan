"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";
import { Reveal } from "./Reveal";

export type GalleryLabels = { closeImage: string; previousImage: string; nextImage: string };

type Props = {
  sources: readonly string[];
  /** Alt text; each picture's number is added to it. */
  alt: string;
  /** Classes of the grid. */
  className: string;
  /** Classes of one tile (shape, rounding, border). */
  frame: string;
  columns?: number;
  labels: GalleryLabels;
};

/** Photo grid whose pictures open in a lightbox. */
export function Gallery({ sources, alt, className, frame, columns = 3, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);

  // Next.js keeps left pages alive: close the lightbox when this one is hidden.
  useLayoutEffect(() => () => setIndex(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={className}>
        {sources.map((src, i) => (
          <Reveal
            as="button"
            type="button"
            key={src}
            delay={(i % columns) * 0.08}
            onClick={() => setIndex(i)}
            className={`group relative block w-full cursor-zoom-in overflow-hidden ${frame}`}
          >
            {/* unoptimized: serve the original file, with no resizing or recompression */}
            <Image
              src={src}
              alt={`${alt} ${i + 1}`}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <Lightbox sources={sources} alt={alt} index={index} setIndex={setIndex} labels={labels} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

type LightboxProps = Pick<Props, "sources" | "alt" | "labels"> & {
  index: number;
  setIndex: (index: number | null) => void;
};

const control =
  "absolute flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand hover:text-black";

function Lightbox({ sources, alt, index, setIndex, labels }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  // Which side the next picture slides in from: 1 = right, -1 = left.
  const [side, setSide] = useState(1);
  const isRtl = () => document.documentElement.dir === "rtl";
  const step = (by: number) => {
    setSide(isRtl() ? -by : by);
    setIndex((index + by + sources.length) % sources.length);
  };
  /** Moves towards a side of the screen: in Arabic, "next" is on the left. */
  const stepToSide = (to: number) => step(isRtl() ? -to : to);

  // Fetch the neighbouring pictures early, so they are ready when asked for.
  useEffect(() => {
    for (const by of [1, -1]) new window.Image().src = sources[(index + by + sources.length) % sources.length];
  }, [sources, index]);

  // A native modal dialog traps focus and returns it to the picture afterwards.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none items-center justify-center overflow-hidden border-0 bg-black/90 p-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onCancel={(e) => {
        e.preventDefault();
        setIndex(null);
      }}
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        stepToSide(e.key === "ArrowRight" ? 1 : -1);
      }}
    >
      {/* The old and new picture share one cell, so they cross over. Clicks beside them reach the backdrop. */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-1 grid-rows-1 place-items-center">
        <AnimatePresence initial={false} custom={side}>
          <motion.img
            key={sources[index]}
            src={sources[index]}
            alt={`${alt} ${index + 1}`}
            draggable={false}
            className="pointer-events-auto col-start-1 row-start-1 max-h-[calc(100svh-11rem)] max-w-[92vw] cursor-grab select-none rounded-lg object-contain active:cursor-grabbing sm:max-h-[82svh] sm:max-w-[calc(100vw-8rem)]"
            custom={side}
            variants={{
              enter: (from: number) => ({ opacity: 0, x: from * 80 }),
              center: { opacity: 1, x: 0 },
              exit: (from: number) => ({ opacity: 0, x: from * -80 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            // Swipe on touch screens (or drag with the mouse).
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, { offset }) => {
              if (Math.abs(offset.x) > 50) stepToSide(offset.x < 0 ? 1 : -1);
            }}
          />
        </AnimatePresence>
      </div>
      <button type="button" aria-label={labels.closeImage} onClick={() => setIndex(null)} className={`${control} end-4 top-4`}>
        <FaXmark className="size-5" />
      </button>
      <button type="button" aria-label={labels.previousImage} onClick={() => step(-1)} className={`${control} start-3 bottom-5 sm:bottom-auto`}>
        <FaChevronLeft className="rtl:rotate-180" />
      </button>
      <button type="button" aria-label={labels.nextImage} onClick={() => step(1)} className={`${control} end-3 bottom-5 sm:bottom-auto`}>
        <FaChevronRight className="rtl:rotate-180" />
      </button>
      <p className="absolute bottom-8 font-sans text-sm text-white/80" dir="ltr">
        {index + 1} / {sources.length}
      </p>
    </motion.dialog>
  );
}
