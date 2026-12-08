import { Sun } from "lucide-react";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { SpinningBadge } from "@/components/ui/SpinningBadge";
import { TextFill } from "@/components/ui/TextFill";
import { badgeText, brand, home } from "@/content/site";
import { MQ, useMediaQuery } from "@/lib/useMediaQuery";

/** "Our story": kicker and spinning badge on the left; text-fill paragraph and four facts on the right. */
export function Story() {
  const desktop = useMediaQuery(MQ.md);
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-24 pt-24 pb-20 md:pt-[150px] md:pb-[120px]">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
        <div className="flex flex-row items-center justify-between gap-7 md:flex-col md:items-start md:justify-start">
          <Reveal>
            <Kicker as="h2" id="story-title">
              {home.story.kicker}
            </Kicker>
          </Reveal>
          <Reveal>
            <SpinningBadge text={badgeText} size={desktop ? 150 : 120}>
              <Sun size={32} strokeWidth={1.6} className="text-saffron" />
            </SpinningBadge>
          </Reveal>
        </div>

        <div className="flex flex-col gap-12 md:gap-16">
          <p className="font-display text-[clamp(30px,3.6vw,54px)] leading-[1.18] font-medium tracking-[-0.015em]">
            <TextFill text={brand.story} />
          </p>
          <RevealGroup as="dl" className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4 lg:gap-8">
            {brand.facts.map((f) => (
              <Reveal key={f.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-ink-2">{f.label}</dt>
                <dd className="font-display text-[44px] leading-none md:text-[56px]">{f.value}</dd>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
