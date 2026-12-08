import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  eachDayOfInterval,
  endOfMonth,
  format,
  getISODay,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfMonth,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { bookedDaysJan2027, usd, weekendRate } from "@/content/site";
import { FIRST_MONTH, rangeLabel } from "@/lib/booking";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Fully booked nights (demo data: January 2027) */
const isBooked = (d: Date) => d.getFullYear() === 2027 && d.getMonth() === 0 && bookedDaysJan2027.includes(d.getDate());
/** Friday and Saturday nights cost more */
const isWeekendNight = (d: Date) => getISODay(d) >= 5 && getISODay(d) <= 6;

type Props = {
  from: Date;
  to: Date;
  onChange: (from: Date, to: Date) => void;
  /** Nightly base rate shown under each day ($520 on Fri/Sat for the $480 villa) */
  rate: number;
  /** Start by choosing the check-out date (opened from the Check-out field) */
  startWith?: "from" | "to";
  /** Called once both dates are chosen */
  onComplete?: () => void;
  className?: string;
};

/**
 * One month, Monday first. Click check-in, then check-out. Booked nights are crossed out and cannot be
 * chosen or stayed across. Arrow keys move between days, PageUp/PageDown between months.
 */
export function RangeCalendar({ from, to, onChange, rate, startWith = "from", onComplete, className }: Props) {
  const id = useId();
  const [month, setMonth] = useState(() => startOfMonth(from));
  const [picking, setPicking] = useState(startWith === "to");
  const [focusDay, setFocusDay] = useState(() => (startWith === "to" ? to : from));
  const gridRef = useRef<HTMLDivElement>(null);

  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });
  const leading = getISODay(days[0]) - 1;
  const canGoBack = isAfter(month, FIRST_MONTH);
  const nights = differenceInCalendarDays(to, from);

  const crossesBooked = (start: Date, end: Date) =>
    eachDayOfInterval({ start, end: addDays(end, -1) }).some((d) => isBooked(d));

  const choose = (d: Date) => {
    if (isBooked(d) || isBefore(d, FIRST_MONTH)) return;
    if (picking && isAfter(d, from) && !crossesBooked(from, d)) {
      onChange(from, d);
      setPicking(false);
      onComplete?.();
    } else {
      onChange(d, addDays(d, 1));
      setPicking(true);
    }
  };

  const moveFocus = (d: Date) => {
    if (isBefore(d, FIRST_MONTH)) return;
    setFocusDay(d);
    if (!isSameMonth(d, month)) setMonth(startOfMonth(d));
    // Focus after render
    requestAnimationFrame(() => gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${format(d, "yyyy-MM-dd")}"]`)?.focus());
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in step) {
      e.preventDefault();
      moveFocus(addDays(focusDay, step[e.key]));
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      moveFocus(addMonths(focusDay, e.key === "PageUp" ? -1 : 1));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      moveFocus(e.key === "Home" ? startOfMonth(focusDay) : endOfMonth(focusDay));
    }
  };

  const goMonth = (delta: number) => {
    const next = addMonths(month, delta);
    setMonth(next);
    setFocusDay(isSameMonth(from, next) ? from : next);
  };

  const navButton =
    "inline-flex size-[42px] items-center justify-center rounded-full border border-line-2 text-ink-2 transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line-2";

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4">
        <button type="button" className={navButton} aria-label="Previous month" disabled={!canGoBack} onClick={() => goMonth(-1)}>
          <ChevronLeft size={16} strokeWidth={1.6} aria-hidden />
        </button>
        <p id={`${id}-month`} aria-live="polite" className="font-display text-[26px] font-medium">
          {format(month, "MMMM yyyy")}
        </p>
        <button type="button" className={navButton} aria-label="Next month" onClick={() => goMonth(1)}>
          <ChevronRight size={16} strokeWidth={1.6} aria-hidden />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center" aria-hidden>
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-1.5 text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase">
            {d}
          </span>
        ))}
      </div>

      <div ref={gridRef} role="group" aria-labelledby={`${id}-month`} className="grid grid-cols-7 gap-1" onKeyDown={onKeyDown}>
        {Array.from({ length: leading }, (_, i) => (
          <span key={`pad-${i}`} aria-hidden />
        ))}
        {days.map((d) => {
          const booked = isBooked(d);
          const isEnd = isSameDay(d, from) || (!picking && isSameDay(d, to));
          const inRange = !picking && isAfter(d, from) && isBefore(d, to);
          const price = isWeekendNight(d) ? weekendRate(rate) : rate;
          const label = [
            format(d, "EEEE d MMMM yyyy"),
            booked ? "booked" : `${usd(price).replace(".00", "")} a night`,
            isSameDay(d, from) ? "check-in" : !picking && isSameDay(d, to) ? "check-out" : null,
          ]
            .filter(Boolean)
            .join(", ");

          return (
            <button
              key={d.toISOString()}
              type="button"
              data-day={format(d, "yyyy-MM-dd")}
              tabIndex={isSameDay(d, focusDay) ? 0 : -1}
              aria-label={label}
              aria-pressed={isEnd || inRange}
              aria-disabled={booked || undefined}
              onClick={() => choose(d)}
              onFocus={() => setFocusDay(d)}
              className={cn(
                "flex h-[52px] flex-col items-center justify-center rounded-[14px] transition-colors duration-200 sm:h-[58px]",
                isEnd && "bg-jungle text-white",
                inRange && "bg-sage text-ink",
                !isEnd && !inRange && !booked && "text-ink hover:bg-sand-2",
                booked && "cursor-not-allowed text-ink-3 line-through",
              )}
            >
              <b className="text-base leading-tight">{format(d, "d")}</b>
              <span className={cn("text-[11px] leading-tight", isEnd ? "opacity-85" : "text-ink-2")}>{booked ? "—" : `$${price}`}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-sm font-semibold text-jungle-3">
        {picking ? "Now choose your check-out date" : `${nights} ${nights === 1 ? "night" : "nights"}, ${rangeLabel(from, to)}`}
      </p>
    </div>
  );
}
