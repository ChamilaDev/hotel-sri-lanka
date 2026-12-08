import { motion, useTransform } from "motion/react";
import { Kicker } from "@/components/ui/Kicker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { brand, heroImage, home } from "@/content/site";
import { ease, fadeUp, useHeroLiftOut, useHeroParallax, useScrollCueOpacity } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";
import { MQ, useMediaQuery } from "@/lib/useMediaQuery";

/** Parallax depths in px over the first 900px of scroll (halved on mobile) */
const PHOTO_DEPTH = 150;
const PALMS_DEPTH = 340;

/**
 * Home hero: the stilt-fishermen photo with the illustrated palm silhouettes in front. Both zoom from
 * 1.18 to 1 on load, then move down at different speeds as you scroll (palms faster), giving depth.
 * The copy rises in, then lifts out over the first 700px.
 */
export function Hero() {
  const desktop = useMediaQuery(MQ.md);
  const depthScale = desktop ? 1 : 0.5;
  const photoBase = useHeroParallax(PHOTO_DEPTH);
  const palmsBase = useHeroParallax(PALMS_DEPTH);
  const photoY = useTransform(photoBase, (v) => v * depthScale);
  const palmsY = useTransform(palmsBase, (v) => v * depthScale);
  const liftOut = useHeroLiftOut();
  const cueOpacity = useScrollCueOpacity();
  const delay = usePageRevealDelay();

  return (
    <section aria-labelledby="hero-title" className="relative h-[clamp(640px,100svh,900px)] overflow-hidden bg-jungle text-paper">
      {/* Load zoom wraps both layers, as in the approved design */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.18 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease, delay }}
      >
        <motion.div className="absolute inset-x-0 -top-10 h-[calc(100%+80px)] will-change-transform" style={{ y: photoY }}>
          <ResponsiveImage image={heroImage} priority sizes="100vw" />
        </motion.div>
        {/* Colour grade: settles the bright surf under the palms and keeps text and nav readable */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-jungle/70 via-jungle/25 to-jungle/60" />
        <motion.img
          src="/art/hero_front.svg"
          alt=""
          aria-hidden
          width={1600}
          height={1000}
          className="pointer-events-none absolute inset-x-0 -top-10 h-[calc(100%+180px)] w-full object-cover will-change-transform"
          style={{ y: palmsY }}
        />
      </motion.div>

      <motion.div
        className="wrap relative z-10 flex flex-col items-center pt-[150px] text-center md:pt-[190px]"
        style={liftOut}
      >
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease, delay: delay + 0.22 }}>
          <Kicker tone="peach">{brand.location}</Kicker>
        </motion.div>
        <SplitHeadline
          id="hero-title"
          lines={[home.hero.lines[0], <em key="em">{home.hero.lines[1]}</em>]}
          className="text-mega mt-[26px] [text-shadow:0_2px_40px_rgb(10_20_20/0.35)]"
          delay={0.1}
        />
        <motion.p
          className="mt-[26px] max-w-[520px] text-lg text-peach/95 [text-shadow:0_1px_16px_rgb(10_20_20/0.45)]"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={delay + 0.7}
        >
          {home.hero.intro}
        </motion.p>
      </motion.div>

      <motion.a
        href="#story"
        className="absolute bottom-[110px] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-peach md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease, delay: delay + 1.3 }}
      >
        <motion.span className="flex flex-col items-center gap-2.5" style={{ opacity: cueOpacity }}>
          <span className="kicker text-[12.5px]">{home.hero.scrollCue}</span>
          <span aria-hidden className="grid h-[54px] w-[34px] place-items-start justify-center rounded-[20px] border-[1.5px] border-peach/70 pt-2.5">
            <span className="block h-2.5 w-1 animate-bob rounded-sm bg-peach" />
          </span>
        </motion.span>
      </motion.a>
    </section>
  );
}
