import { motion } from "motion/react";
import { distances, experiencesPage } from "@/content/site";
import { ease, stagger } from "@/lib/motion";

/** Travel times from Talmira. Each gold bar grows from 0 to its width when the list comes into view, 80ms apart. */
export function DistanceBars() {
  return (
    <motion.ul
      aria-label={experiencesPage.around.distancesLabel}
      className="flex flex-col"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {distances.map((d) => (
        <li key={d.place} className="border-b border-jungle-line py-5">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <span className="font-display text-[24px] leading-tight font-medium md:text-[28px]">{d.place}</span>
            <span className="shrink-0 text-sm font-bold text-gold">{d.time}</span>
          </div>
          <div aria-hidden className="h-[3px] rounded-sm bg-jungle-line">
            <motion.span
              className="block h-full origin-left rounded-sm bg-gold"
              style={{ width: `${d.pct}%` }}
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease } } }}
            />
          </div>
        </li>
      ))}
    </motion.ul>
  );
}
