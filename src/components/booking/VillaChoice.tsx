import { Check } from "lucide-react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { bookPage, usd, villas } from "@/content/site";
import { villaIssue, type Stay } from "@/lib/booking";
import { cn } from "@/lib/utils";

const copy = bookPage.villa;
const dollars = (n: number) => usd(n).replace(".00", "");

type Props = { stay: Stay; onChoose: (slug: string) => void; legendId: string };

/** Villa radio cards (native radios, so arrow keys work) with photo, specs, price and availability for the stay. */
export function VillaChoice({ stay, onChoose, legendId }: Props) {
  return (
    <fieldset aria-labelledby={legendId} className="grid gap-3.5">
      {villas.map((v) => {
        const issue = villaIssue(v.slug, stay);
        const selected = stay.villa === v.slug;
        const note = issue === "taken" ? copy.taken : issue === "guests" ? copy.tooSmall(v.guests) : v.leftForDates;
        return (
          <label
            key={v.slug}
            className={cn(
              "group grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 rounded-[20px] border-[1.5px] p-3 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-saffron sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:gap-5",
              selected ? "border-jungle bg-sage-2" : "border-line",
              issue ? "cursor-not-allowed" : "cursor-pointer hover:border-line-2",
            )}
          >
            <input
              type="radio"
              name="villa"
              value={v.slug}
              checked={selected}
              disabled={issue !== null}
              onChange={() => onChoose(v.slug)}
              className="sr-only"
            />
            <span className={cn("relative block h-[96px] overflow-hidden rounded-[14px] bg-sand-2 sm:h-[116px]", issue && "opacity-50")}>
              <ResponsiveImage image={v.image} decorative sizes="180px" className="transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.06]" />
              {selected && (
                <span aria-hidden className="absolute top-2 left-2 grid size-6 place-items-center rounded-full bg-jungle text-white">
                  <Check size={14} strokeWidth={2.4} />
                </span>
              )}
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className={cn("font-display text-[24px] leading-tight font-medium sm:text-[26px]", issue && "text-ink-3")}>{v.name}</span>
              <span className="text-sm text-ink-2">{copy.meta(v)}</span>
              <span className={cn("text-[12.5px] font-bold", issue ? "text-ink-3" : "text-saffron-d")}>{note}</span>
            </span>
            <span className="col-span-2 flex items-baseline gap-2 border-t border-line pt-2 sm:col-span-1 sm:flex-col sm:items-end sm:gap-0.5 sm:border-0 sm:pt-0 sm:pr-2.5">
              <span className="font-display text-[30px] leading-none">{dollars(v.rate)}</span>
              <span className="text-[12.5px] text-ink-3">{copy.perNight}</span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
