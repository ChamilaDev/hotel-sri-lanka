import { subDays, format } from "date-fns";
import { Star } from "lucide-react";
import { useRef, useState } from "react";
import { RangeCalendar } from "@/components/booking/RangeCalendar";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { Stepper } from "@/components/ui/Stepper";
import { quote, usd, villaPage, type Villa } from "@/content/site";
import { bookHref, defaultStayFor, isVillaFree, nightsOf, type Stay } from "@/lib/booking";
import { cn } from "@/lib/utils";

const copy = villaPage.booking;
/** Free cancellation ends 14 days before check-in */
const CANCEL_DAYS = 14;
const dollars = (n: number) => usd(n).replace(".00", "");
const fieldLabel = "text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase";

/**
 * Sticky booking card: dates (range calendar popover), guests stepper, a live price breakdown from quote()
 * (10% service charge, then 18% VAT) and Reserve → /book with the stay in the query.
 */
export function BookingCard({ villa }: { villa: Villa }) {
  const [stay, setStay] = useState<Stay>(() => defaultStayFor(villa.slug));
  const [open, setOpen] = useState<"from" | "to" | null>(null);
  const datesRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(null);

  const nights = nightsOf(stay);
  const q = quote(villa.rate, nights, stay.adults, stay.addons);
  const free = isVillaFree(villa.slug, stay.from, stay.to);
  const lines = [
    { label: copy.nights(dollars(villa.rate), nights), value: q.room },
    { label: copy.service, value: q.service },
    { label: copy.vat, value: q.vat },
  ];

  return (
    <aside aria-label={copy.label} className="rounded-card border border-line bg-paper p-6 shadow-float md:p-[30px]">
      <div className="flex items-baseline justify-between gap-4">
        <p>
          <span className="font-display text-[40px] leading-none">{dollars(villa.rate)}</span>{" "}
          <span className="text-sm text-ink-3">{copy.perNight}</span>
        </p>
        <p className="flex items-center gap-1 text-sm" aria-label={copy.rating(villa.rating.score, villa.rating.count)}>
          <Star size={14} aria-hidden className="fill-gold text-gold" />
          <b aria-hidden>{villa.rating.score}</b>
          <span aria-hidden className="text-ink-3">
            ({villa.rating.count})
          </span>
        </p>
      </div>

      <div ref={datesRef} className="relative mt-5">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line-2">
          {(["from", "to"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open !== null}
              onClick={() => setOpen((o) => (o === key ? null : key))}
              className={cn(
                "flex flex-col gap-0.5 px-3.5 py-3 text-left transition-colors duration-300 hover:bg-sand",
                key === "from" && "border-r border-line-2",
                open === key && "bg-sand",
              )}
            >
              <span className={fieldLabel}>{key === "from" ? copy.checkIn : copy.checkOut}</span>
              <span className="text-base">{format(key === "from" ? stay.from : stay.to, "d MMM yyyy")}</span>
            </button>
          ))}
        </div>
        <Popover
          open={open !== null}
          onClose={close}
          label={copy.calendarTitle}
          ignoreRef={datesRef}
          initialFocus='[data-day][tabindex="0"]'
          // Phones: from the screen gutter (card padding + border = 25px). Desktop: opens leftwards from the card's edge.
          className="top-full -left-[25px] mt-3 w-[min(420px,calc(100vw-40px))] md:left-0 lg:-right-[31px] lg:left-auto"
        >
          <RangeCalendar
            key={open ?? "closed"}
            from={stay.from}
            to={stay.to}
            rate={villa.rate}
            startWith={open === "to" ? "to" : "from"}
            onChange={(from, to) => setStay((s) => ({ ...s, from, to }))}
            onComplete={() => window.setTimeout(close, 250)}
          />
        </Popover>
      </div>

      {/* Fades out under the open calendar so its border doesn't show through the popover's rounded corners */}
      <Stepper
        className={cn("mt-3 transition-opacity duration-300", open !== null && "opacity-0")}
        label={copy.guests}
        note={copy.guestsNote(villa.guests)}
        value={stay.adults}
        min={1}
        max={villa.guests}
        onChange={(adults) => setStay((s) => ({ ...s, adults }))}
      />

      <p role="status" className="empty:hidden mt-3 text-sm font-semibold text-saffron-d">
        {free ? "" : copy.taken}
      </p>

      {free ? (
        <Button href={bookHref(stay, 3)} className="mt-[18px] h-14! w-full" arrow>
          {copy.reserve}
        </Button>
      ) : (
        <Button className="mt-[18px] h-14! w-full" disabled>
          {copy.reserve}
        </Button>
      )}
      <p className="mt-2.5 text-center text-[12.5px] text-ink-3">{copy.note(format(subDays(stay.from, CANCEL_DAYS), "d MMM"))}</p>

      <dl aria-label={copy.breakdownLabel} aria-live="polite" className="mt-5 flex flex-col gap-2.5 border-t border-line pt-[18px] text-sm">
        {lines.map((l) => (
          <div key={l.label} className="flex justify-between gap-4">
            <dt className="text-ink-2">{l.label}</dt>
            <dd className="tabular-nums">{usd(l.value)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-line pt-3 font-extrabold">
          <dt>{copy.total}</dt>
          <dd className="tabular-nums">{usd(q.total)}</dd>
        </div>
      </dl>
    </aside>
  );
}
