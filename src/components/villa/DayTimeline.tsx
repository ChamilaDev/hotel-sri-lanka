import { motion } from "motion/react";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { dayAtTalmira, villaPage } from "@/content/site";
import { useDotFill, useTimelineDraw } from "@/lib/motion";

const copy = villaPage.day;

/** Dark "A day here": a gold line draws down the list as you scroll; each dot fills as its item reaches 60% of the viewport. */
export function DayTimeline() {
  const { ref, scaleY } = useTimelineDraw<HTMLOListElement>();

  return (
    <section aria-labelledby="day-title" className="rounded-[40px] bg-jungle py-20 text-cream md:py-[110px]">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-[140px] lg:self-start">
          <Reveal>
            <Kicker tone="gold">{copy.kicker}</Kicker>
          </Reveal>
          <SplitHeadline as="h2" id="day-title" trigger="view" lines={[copy.title[0], <em key="em">{copy.title[1]}</em>]} className="text-d2" />
          <Reveal as="p" className="text-mist">
            {copy.lead}
          </Reveal>
        </div>
        <ol ref={ref} className="relative grid gap-[34px] pl-10">
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-jungle-line" />
          <motion.span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top bg-gold" style={{ scaleY }} />
          {dayAtTalmira.map((d) => (
            <Item key={d.time} {...d} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Item({ time, title, text }: (typeof dayAtTalmira)[number]) {
  const { ref, fill } = useDotFill<HTMLLIElement>();
  return (
    <li ref={ref} className="relative">
      <span aria-hidden className="absolute top-1.5 -left-10 size-4 rounded-full border-2 border-gold bg-jungle">
        <motion.span className="absolute inset-[2px] rounded-full bg-gold" style={{ scale: fill }} />
      </span>
      <Reveal y={40}>
        <p className="kicker text-gold">{time}</p>
        <h3 className="text-d3 mt-1">{title}</h3>
        <p className="mt-1 text-sm text-mist">{text}</p>
      </Reveal>
    </li>
  );
}
