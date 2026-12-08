import { Kicker } from "@/components/ui/Kicker";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { amenities, villasPage } from "@/content/site";
import { icons } from "./icons";

const copy = villasPage.amenities;

/** Dark "In every villa" section: eight amenities in a hairline grid. */
export function AmenityGrid() {
  return (
    <section aria-labelledby="amenities-title" className="rounded-[40px] bg-jungle py-20 text-cream md:py-[110px]">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <Reveal>
              <Kicker tone="gold">{copy.kicker}</Kicker>
            </Reveal>
            <Reveal>
              <h2 id="amenities-title" className="text-d2">
                {copy.title}
              </h2>
            </Reveal>
          </div>
          <Reveal as="p" className="max-w-[420px] text-mist">
            {copy.lead}
          </Reveal>
        </div>
        <RevealGroup as="ul" className="grid gap-px overflow-hidden rounded-[24px] bg-jungle-line sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a) => {
            const Icon = icons[a.icon];
            return (
              <Reveal as="li" key={a.title} y={40} className="flex flex-col gap-3.5 bg-jungle p-7 md:p-8">
                <Icon size={28} strokeWidth={1.6} aria-hidden className="text-gold" />
                <h3 className="text-[17px] font-bold">{a.title}</h3>
                <p className="text-sm text-mist">{a.text}</p>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
