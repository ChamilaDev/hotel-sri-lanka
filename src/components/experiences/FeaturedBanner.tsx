import { Clock, TrainFront, Users } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { experiences, experiencesPage } from "@/content/site";
import { addToStayHref } from "@/lib/booking";
import { useClipGrow } from "@/lib/motion";

const copy = experiencesPage.featured;
const experience = experiences.find((x) => x.slug === copy.slug) ?? experiences[0];
const factIcons = [Clock, TrainFront, Users];

/** Full-bleed tea-country banner that opens from a rounded inset card (clip-grow) while the photo settles. */
export function FeaturedBanner() {
  const { ref, clipPath, scale } = useClipGrow<HTMLDivElement>();

  return (
    <section aria-labelledby="featured-title" className="pt-5 pb-24 md:pb-[110px]">
      <motion.div ref={ref} style={{ clipPath }} className="relative h-[640px] overflow-hidden bg-jungle md:h-[760px]">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <ResponsiveImage image={experience.image} sizes="100vw" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-jungle/45 md:bg-transparent md:bg-gradient-to-r md:from-jungle/75 md:via-jungle/30 md:to-jungle/5" />
        <div className="wrap absolute inset-0 flex items-end pb-14 md:items-center md:pb-0">
          <div className="flex max-w-[520px] flex-col gap-[18px] text-white">
            <Kicker tone="peach">{copy.kicker}</Kicker>
            <h2 id="featured-title" className="text-d1">
              {copy.title}
            </h2>
            <p className="text-cream">{copy.text}</p>
            <ul className="flex flex-wrap gap-x-[22px] gap-y-2.5 text-sm font-semibold">
              {copy.facts.map((fact, i) => {
                const Icon = factIcons[i] ?? Clock;
                return (
                  <li key={fact} className="flex items-center gap-2">
                    <Icon size={18} strokeWidth={1.6} aria-hidden />
                    {fact}
                  </li>
                );
              })}
            </ul>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Button href={addToStayHref(experience)} variant="white" arrow aria-label={experiencesPage.addOf(copy.title)}>
                {experiencesPage.add}
              </Button>
              <p className="font-display text-[26px]">
                {copy.price} <span className="font-sans text-sm">{copy.per}</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
