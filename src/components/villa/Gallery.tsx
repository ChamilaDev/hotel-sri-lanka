import { Eye } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { villaPage, type Shot } from "@/content/site";
import { useImageDrift } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

const copy = villaPage.gallery;

/** Gallery mosaic: one large 2×2 photo and four small ones. Each opens the lightbox. */
export function Gallery({ images }: { images: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-labelledby="gallery-title" className="pb-24 md:pb-[110px]">
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <Reveal>
            <h2 id="gallery-title" className="text-d2">
              {copy.title}
            </h2>
          </Reveal>
          <Reveal>
            <Button variant="outline" size="sm" onClick={() => setOpen(0)}>
              <Eye size={16} strokeWidth={1.6} aria-hidden />
              {copy.viewAll}
            </Button>
          </Reveal>
        </div>
        <RevealGroup as="ul" className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:gap-4 lg:grid-cols-4 lg:grid-rows-[280px_280px]">
          {images.slice(0, 5).map((shot, i) => (
            <Reveal as="li" key={i} y={40} className={cn(i === 0 && "col-span-2 row-span-2")}>
              <Tile shot={shot} large={i === 0} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}
        </RevealGroup>
      </div>
      <Lightbox images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}

function Tile({ shot, large, onOpen }: { shot: Shot; large: boolean; onOpen: () => void }) {
  const { ref, y } = useImageDrift<HTMLButtonElement>();
  const reduce = useReducedMotion();

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={copy.open(shot.alt)}
      className="group relative isolate block h-full w-full cursor-zoom-in overflow-hidden rounded-frame bg-sand-2"
    >
      <motion.span className="absolute inset-0 block" style={reduce ? undefined : { y, scale: 1.16 }}>
        <span className="block h-full w-full transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.06]">
          <ResponsiveImage image={shot} decorative sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} />
        </span>
      </motion.span>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
      <span aria-hidden className="absolute bottom-4 left-4 text-[12px] font-bold tracking-[0.16em] text-white uppercase md:bottom-[18px] md:left-5">
        {shot.caption}
      </span>
    </button>
  );
}
