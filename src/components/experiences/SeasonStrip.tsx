import { format } from "date-fns";
import { motion } from "motion/react";
import { experiencesPage, months } from "@/content/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

const copy = experiencesPage.around.seasons;
const monthName = (i: number) => format(new Date(2027, i, 1), "MMMM");

/** "When to come": twelve month bars, gold for the dry season, moss for the green season. Bars rise in when in view. */
export function SeasonStrip() {
  return (
    <div className="mt-[18px] flex flex-col gap-3.5 rounded-[22px] bg-jungle-2 p-[22px] md:p-[26px]">
      <p className="kicker text-[11.5px] text-gold">{copy.kicker}</p>
      <motion.ul
        aria-label={copy.label}
        className="grid grid-cols-12 gap-1"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
      >
        {months.map((m, i) => (
          <li key={i} className="flex flex-col items-center gap-1.5">
            <motion.span
              aria-hidden
              className={cn("block h-11 w-full origin-bottom rounded-lg", m.dry ? "bg-gold" : "bg-moss")}
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease } } }}
            />
            <span aria-hidden className="text-[12px] text-mist">
              {m.m}
            </span>
            <span className="sr-only">
              {monthName(i)}: {m.dry ? copy.dry : copy.green}
            </span>
          </li>
        ))}
      </motion.ul>
      <ul aria-hidden className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-mist">
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-gold" />
          {copy.dry}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-moss" />
          {copy.green}
        </li>
      </ul>
    </div>
  );
}
