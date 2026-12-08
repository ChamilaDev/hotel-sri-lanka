import { ChevronRight, Ruler, Users, Waves } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { villaPage, type Villa } from "@/content/site";
import { ease, useHeroLiftOut } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";
import { icons } from "./icons";

/** Splits "Ocean Pool Villa" into "Ocean Pool" + italic "Villa" (last word), as in the design */
function nameLines(name: string) {
  const words = name.split(" ");
  const last = words.pop() ?? name;
  return [words.join(" "), <em key="em">{last}</em>].filter(Boolean);
}

/**
 * Full-height villa hero: photo zooms from 1.12 to 1 on load; breadcrumb, mega name and four spec pills
 * rise in, then lift out (fade, up 80px, scale 0.96) over the first 700px of scroll.
 */
export function VillaHero({ villa }: { villa: Villa }) {
  const delay = usePageRevealDelay();
  const liftOut = useHeroLiftOut();
  const Outlook = icons[villa.outlook.icon];
  const pills = [
    { Icon: Ruler, label: villa.size },
    { Icon: Users, label: `Up to ${villa.guests} guests` },
    { Icon: Waves, label: villa.pool },
    { Icon: Outlook, label: villa.outlook.label },
  ];

  return (
    <section aria-labelledby="villa-title" className="relative h-[clamp(620px,100svh,920px)] overflow-hidden bg-jungle text-white">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease, delay }}
      >
        <ResponsiveImage image={villa.image} priority sizes="100vw" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_28_24/0.45),transparent_30%,transparent_45%,rgb(10_28_24/0.75))]" />

      <motion.div className="wrap absolute inset-x-0 bottom-12 md:bottom-[70px]" style={liftOut}>
        <motion.nav
          aria-label={villaPage.breadcrumb.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease, delay: delay + 0.22 }}
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/90">
            <li>
              <Link to="/" className="link-line">
                {villaPage.breadcrumb.home}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} strokeWidth={1.6} />
            </li>
            <li>
              <Link to="/villas" className="link-line">
                {villaPage.breadcrumb.villas}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} strokeWidth={1.6} />
            </li>
            <li aria-current="page">{villa.name}</li>
          </ol>
        </motion.nav>
        <SplitHeadline
          id="villa-title"
          lines={nameLines(villa.name)}
          className="text-mega mt-[18px] [text-shadow:0_2px_40px_rgb(10_20_20/0.35)]"
          delay={0.1}
        />
        <motion.ul
          className="mt-[26px] flex flex-wrap gap-2.5 md:gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: delay + 0.6 }}
        >
          {pills.map(({ Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold"
            >
              <Icon size={16} strokeWidth={1.6} aria-hidden />
              {label}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
