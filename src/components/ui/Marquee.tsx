import { Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  className?: string;
  /** Accessible name for the list */
  label?: string;
};

/**
 * Endless row of huge italic serif names with a sun between them. CSS animation (38s), pauses on
 * hover, stops under reduced motion. The list is duplicated for a seamless loop; the copy is aria-hidden.
 */
export function Marquee({ items, className, label = "Places nearby" }: Props) {
  return (
    <div className={cn("group/mq overflow-hidden", className)}>
      <div className="flex w-max animate-marquee group-hover/mq:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 1 || undefined}
            className="flex shrink-0 items-center gap-14 pr-14 font-display text-[clamp(56px,7vw,96px)] leading-[1.1] italic"
          >
            {items.map((item) => (
              <li key={item} className="flex items-center gap-14 whitespace-nowrap">
                {item}
                <Sun aria-hidden size={32} strokeWidth={1.6} className="shrink-0 text-saffron" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
