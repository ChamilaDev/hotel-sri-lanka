import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { home, villas } from "@/content/site";
import { useClipGrow } from "@/lib/motion";

const villa = villas.find((v) => v.slug === home.signature.slug) ?? villas[0];

/** Full-bleed Ocean Pool Villa image that opens from a rounded inset card while the photo settles from 1.35 to 1. */
export function SignatureVilla() {
  const { ref, clipPath, scale } = useClipGrow<HTMLDivElement>();

  return (
    <section aria-labelledby="signature-title" className="pb-24 md:pb-[140px]">
      <motion.div ref={ref} style={{ clipPath }} className="relative h-[520px] overflow-hidden bg-jungle md:h-[720px]">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <ResponsiveImage image={villa.image} sizes="100vw" />
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-b from-transparent to-jungle/60" />
        <div className="wrap absolute inset-x-0 bottom-10 flex flex-wrap items-end justify-between gap-6 text-white md:bottom-14">
          <div className="flex flex-col gap-2.5">
            <Kicker tone="peach">{home.signature.kicker}</Kicker>
            <h2 id="signature-title" className="text-d1">
              {villa.name}
            </h2>
          </div>
          <Button href={`/villas/${villa.slug}`} variant="white" arrow>
            {home.signature.cta}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
