import { Star } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { TextFill } from "@/components/ui/TextFill";
import { home, review } from "@/content/site";

/** Guest review: five gold stars, text-fill quote, guest name and three score pills. */
export function Review() {
  return (
    <section aria-labelledby="review-title" className="py-24 md:py-[110px]">
      <h2 id="review-title" className="sr-only">
        {home.review.label}
      </h2>
      <figure className="wrap flex max-w-[1040px] flex-col items-center gap-[30px] text-center">
        <Reveal>
          <span role="img" aria-label={home.review.stars} className="flex gap-1 text-gold">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={20} aria-hidden fill="currentColor" strokeWidth={0} />
            ))}
          </span>
        </Reveal>
        <blockquote className="font-display text-[clamp(28px,3.4vw,50px)] leading-[1.2] font-medium tracking-[-0.015em]">
          <TextFill text={`“${review.quote}”`} />
        </blockquote>
        <figcaption className="text-sm text-ink-2">
          <b className="text-ink">{review.by}</b> · {review.detail}
        </figcaption>
        <RevealGroup as="ul" className="mt-2 flex flex-wrap justify-center gap-3">
          {review.scores.map((s) => (
            <Reveal as="li" key={s.label} y={30} className="flex items-center gap-2.5 rounded-full border border-line px-[18px] py-2.5 text-sm">
              <b className="font-display text-[22px] font-medium">{s.score}</b>
              <span className="text-ink-2">{s.label}</span>
            </Reveal>
          ))}
        </RevealGroup>
      </figure>
    </section>
  );
}
