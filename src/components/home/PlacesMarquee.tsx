import { Marquee } from "@/components/ui/Marquee";
import { places } from "@/content/site";

/** Huge italic place names drifting past (CSS marquee, 38s, pauses on hover). */
export function PlacesMarquee() {
  return (
    <section aria-label="Places nearby" className="overflow-hidden pt-10 pb-20">
      <Marquee items={places} label="Places nearby" />
    </section>
  );
}
