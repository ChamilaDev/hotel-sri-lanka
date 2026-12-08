import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { villaPage, type Shot } from "@/content/site";
import { useFocusTrap } from "@/lib/a11y";
import { useScrollLock } from "@/lib/lenis";
import { ease } from "@/lib/motion";

const copy = villaPage.gallery;

type Props = {
  images: Shot[];
  /** Open photo, or null when closed */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Photo viewer: fades in and scales from 0.96. Arrow keys, the buttons or a swipe change photos with a crossfade.
 * Traps focus, locks page scroll, closes on Esc and returns focus to the photo that opened it.
 */
export function Lightbox({ images, index, onChange, onClose }: Props) {
  return createPortal(
    <AnimatePresence>
      {index !== null && <Viewer images={images} index={index} onChange={onChange} onClose={onClose} />}
    </AnimatePresence>,
    document.body,
  );
}

/** Swipe distance (px) or speed (px/s) that changes the photo */
const SWIPE_DISTANCE = 60;
const SWIPE_SPEED = 400;

function Viewer({ images, index, onChange, onClose }: Props & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  useScrollLock(true);

  const n = images.length;
  const go = (step: number) => onChange((index + step + n) % n);
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goRef.current(1);
      if (e.key === "ArrowLeft") goRef.current(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_SPEED) go(1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_SPEED) go(-1);
  };

  const photo = images[index];
  const round = "inline-flex items-center justify-center rounded-full bg-white text-jungle transition-colors duration-300 hover:bg-sand-2";

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={copy.viewer}
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-jungle/95 px-5 py-20 outline-none md:px-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.4, ease }}
    >
      <button type="button" onClick={onClose} className={`${round} absolute top-5 right-5 h-[42px] gap-2 px-[18px] text-[13.5px] font-bold md:top-6 md:right-6`}>
        <X size={16} strokeWidth={1.6} aria-hidden />
        {copy.close}
      </button>

      <motion.figure
        className="flex w-full max-w-[1100px] flex-col gap-3.5 text-cream"
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.5, ease }}
      >
        <motion.div
          className="relative aspect-[4/5] max-h-[calc(100dvh-200px)] w-full cursor-grab touch-pan-y overflow-hidden rounded-[20px] bg-jungle-2 active:cursor-grabbing sm:aspect-[16/10]"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onDragEnd={onDragEnd}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <ResponsiveImage image={photo} sizes="(min-width: 1200px) 1100px, 100vw" draggable={false} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <figcaption aria-live="polite" className="flex justify-between gap-4 text-sm">
          <span>{photo.alt}</span>
          <span className="shrink-0 tabular-nums">{copy.position(index + 1, n)}</span>
        </figcaption>
      </motion.figure>

      <button type="button" aria-label={copy.prev} onClick={() => go(-1)} className={`${round} absolute bottom-5 left-5 size-[52px] md:top-1/2 md:bottom-auto md:left-6 md:-translate-y-1/2`}>
        <ChevronLeft size={20} strokeWidth={1.6} aria-hidden />
      </button>
      <button type="button" aria-label={copy.next} onClick={() => go(1)} className={`${round} absolute right-5 bottom-5 size-[52px] md:top-1/2 md:right-6 md:bottom-auto md:-translate-y-1/2`}>
        <ChevronRight size={20} strokeWidth={1.6} aria-hidden />
      </button>
    </motion.div>
  );
}
