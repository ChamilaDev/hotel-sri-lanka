import { ArrowRight, Clock, Sun } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Frame } from "@/components/ui/Frame";
import { experiencesPage, type Experience } from "@/content/site";
import { addToStayHref } from "@/lib/booking";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  experience: Experience;
  /** Middle column of the three-column grid: sits 60px lower */
  offset: boolean;
};

/** Grid card: drifting photo with a category pill, name, text, duration, season, price and "Add to my stay". */
export const ExperienceCard = forwardRef<HTMLLIElement, Props>(function ExperienceCard({ experience: x, offset }, ref) {
  return (
    <motion.li
      ref={ref}
      layout
      // Appears when scrolled into view on first load, and straight away when a filter brings it back
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3, ease } }}
      transition={{ duration: 0.9, ease, layout: { duration: 0.8, ease } }}
      className={cn(offset && "lg:mt-[60px]")}
    >
      <article aria-labelledby={`x-${x.slug}`} className="group flex flex-col gap-4">
        <Frame image={x.image} className="h-[380px] md:h-[440px]" rounded="rounded-[24px]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw">
          <span className="absolute top-[18px] left-5 rounded-full bg-paper/92 px-3 py-1.5 text-[12px] font-bold tracking-[0.16em] text-ink uppercase">
            {x.category}
          </span>
        </Frame>
        <div className="flex flex-col gap-1.5">
          <h3 id={`x-${x.slug}`} className="text-d3">
            {x.name}
          </h3>
          <p className="text-sm text-ink-2">{x.short ?? x.description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-3.5 text-sm">
          <span className="flex flex-wrap gap-x-3.5 gap-y-1 text-ink-2">
            <span className="flex items-center gap-1.5">
              <Clock size={16} strokeWidth={1.6} aria-hidden />
              {x.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Sun size={16} strokeWidth={1.6} aria-hidden />
              {x.season}
            </span>
          </span>
          <b>{x.price}</b>
        </div>
        <Link
          to={addToStayHref(x)}
          aria-label={experiencesPage.addOf(x.name)}
          className="group/l link-line inline-flex items-center gap-2 self-start text-sm font-bold text-saffron-d"
        >
          {experiencesPage.add}
          <ArrowRight size={16} strokeWidth={1.6} aria-hidden className="transition-transform duration-500 ease-soft group-hover/l:translate-x-1" />
        </Link>
      </article>
    </motion.li>
  );
});
