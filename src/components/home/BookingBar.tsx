import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { RangeCalendar } from "@/components/booking/RangeCalendar";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { Stepper } from "@/components/ui/Stepper";
import { home, usd, villas } from "@/content/site";
import { availableVillas, bookHref, DEFAULT_STAY, guestsLabel, LIMITS, rangeLabel, shortDate, type Stay } from "@/lib/booking";
import { ease } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";
import { MQ, useMediaQuery } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

const copy = home.bookingBar;
type Field = "from" | "to" | "guests" | "villa";

const cheapestRate = Math.min(...villas.map((v) => v.rate));
/** $480 (whole dollars) */
const dollars = (n: number) => usd(n).replace(".00", "");
const rateFor = (stay: Stay) => villas.find((v) => v.slug === stay.villa)?.rate ?? cheapestRate;
const villaName = (slug: string | null) => villas.find((v) => v.slug === slug)?.name ?? copy.anyVilla;
const sameStay = (a: Stay, b: Stay) =>
  a.villa === b.villa && +a.from === +b.from && +a.to === +b.to && a.adults === b.adults && a.children === b.children;

/**
 * Booking bar overlapping the hero by 64px. Desktop: four fields that open popovers (calendar, guests,
 * villa list) and a saffron submit. Below 1024px: one "Check availability" button that opens a bottom sheet.
 * Submitting shows availability and links to /book with the stay in the query.
 */
export function BookingBar() {
  const desktop = useMediaQuery(MQ.lg);
  const pageDelay = usePageRevealDelay();
  const [stay, setStay] = useState<Stay>({ ...DEFAULT_STAY, villa: null });
  const [checked, setChecked] = useState<Stay | null>(null);
  const update = (patch: Partial<Stay>) => setStay((s) => ({ ...s, ...patch }));
  const isCurrent = checked !== null && sameStay(checked, stay);

  return (
    <section aria-label={copy.label} className="relative z-10 -mt-16">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 1.1 + pageDelay }}
        >
          {desktop ? (
            <DesktopBar stay={stay} update={update} onCheck={() => setChecked(stay)} isCurrent={isCurrent} />
          ) : (
            <MobileBar stay={stay} update={update} onCheck={() => setChecked(stay)} />
          )}
        </motion.div>
        <div aria-live="polite" className="min-h-[1lh] pt-3.5">
          <AnimatePresence mode="wait">{checked && <Result key={+checked.from + checked.adults} stay={checked} />}</AnimatePresence>
        </div>
      </div>
    </section>
  );
}

type BarProps = { stay: Stay; update: (patch: Partial<Stay>) => void; onCheck: () => void };

function DesktopBar({ stay, update, onCheck, isCurrent }: BarProps & { isCurrent: boolean }) {
  const [open, setOpen] = useState<Field | null>(null);
  const barRef = useRef<HTMLFormElement>(null);
  const close = () => setOpen(null);
  const toggle = (f: Field) => setOpen((o) => (o === f ? null : f));

  const fields: { key: Field; label: string; value: string }[] = [
    { key: "from", label: copy.checkIn, value: shortDate(stay.from) },
    { key: "to", label: copy.checkOut, value: shortDate(stay.to) },
    { key: "guests", label: copy.guests, value: stay.children ? `${stay.adults + stay.children} guests` : guestsLabel(stay.adults, 0) },
    { key: "villa", label: copy.villa, value: villaName(stay.villa) },
  ];
  const dateOpen = open === "from" || open === "to";

  return (
    <form
      ref={barRef}
      onSubmit={(e) => {
        e.preventDefault();
        close();
        onCheck();
      }}
      className="relative grid grid-cols-[repeat(4,minmax(0,1fr))_auto] items-center gap-2 rounded-card bg-paper py-[18px] pr-[18px] pl-9 shadow-float"
    >
      {fields.map((f) => (
        <div key={f.key} className="relative">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open === f.key || (dateOpen && (f.key === "from" || f.key === "to"))}
            onClick={() => toggle(f.key)}
            className={cn(
              "flex w-full flex-col gap-0.5 rounded-2xl border-l border-line px-4 py-2.5 text-left transition-colors duration-300 hover:bg-sand",
              open === f.key && "bg-sand",
            )}
          >
            <span className="text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase">{f.label}</span>
            <span className="truncate font-display text-2xl">{f.value}</span>
          </button>

          {f.key === "from" && (
            <Popover
              open={dateOpen}
              onClose={close}
              label={copy.calendarTitle}
              ignoreRef={barRef}
              initialFocus='[data-day][tabindex="0"]'
              className="top-full left-0 mt-4 w-[420px]"
            >
              <RangeCalendar
                key={open ?? "closed"}
                from={stay.from}
                to={stay.to}
                rate={rateFor(stay)}
                startWith={open === "to" ? "to" : "from"}
                onChange={(from, to) => update({ from, to })}
                onComplete={() => window.setTimeout(close, 250)}
              />
            </Popover>
          )}
          {f.key === "guests" && (
            <Popover open={open === "guests"} onClose={close} label={copy.guestsTitle} ignoreRef={barRef} className="top-full left-0 mt-4 w-[340px]">
              <GuestSteppers stay={stay} update={update} />
              <Button size="sm" variant="dark" className="mt-4 w-full" onClick={close}>
                {copy.done}
              </Button>
            </Popover>
          )}
          {f.key === "villa" && (
            <Popover
              open={open === "villa"}
              onClose={close}
              label={copy.villaTitle}
              ignoreRef={barRef}
              initialFocus="input:checked"
              className="top-full right-0 mt-4 w-[360px]"
            >
              <VillaOptions stay={stay} update={(p) => { update(p); close(); }} />
            </Popover>
          )}
        </div>
      ))}
      <button
        type="submit"
        className="btn-wipe group/btn inline-flex h-16 items-center gap-2.5 rounded-full bg-saffron px-[30px] text-[14.5px] font-bold tracking-[0.04em] whitespace-nowrap text-white [--wipe:var(--color-jungle)] active:scale-[0.98]"
      >
        {isCurrent ? copy.updated : copy.submit}
        <ArrowRight size={18} strokeWidth={1.6} aria-hidden className="transition-transform duration-500 ease-soft group-hover/btn:translate-x-1" />
      </button>
    </form>
  );
}

function MobileBar({ stay, update, onCheck }: BarProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-between gap-4 rounded-card bg-paper py-3 pr-3 pl-6 text-left shadow-float"
      >
        <span className="flex min-w-0 flex-col">
          <span className="text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase">{copy.label}</span>
          <span className="truncate font-display text-xl">
            {rangeLabel(stay.from, stay.to).replace(/ \d{4}$/, "")} · {guestsLabel(stay.adults, stay.children)}
          </span>
        </span>
        <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-saffron text-white">
          <ArrowRight size={20} strokeWidth={1.6} aria-hidden />
        </span>
      </button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={copy.label}
        footer={
          <Button
            arrow
            className="w-full"
            onClick={() => {
              onCheck();
              setOpen(false);
            }}
          >
            {copy.submit}
          </Button>
        }
      >
        <SheetSection title={copy.calendarTitle}>
          <RangeCalendar from={stay.from} to={stay.to} rate={rateFor(stay)} onChange={(from, to) => update({ from, to })} />
        </SheetSection>
        <SheetSection title={copy.guestsTitle}>
          <GuestSteppers stay={stay} update={update} />
        </SheetSection>
        <SheetSection title={copy.villaTitle}>
          <VillaOptions stay={stay} update={update} />
        </SheetSection>
      </BottomSheet>
    </>
  );
}

function SheetSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-line pb-7 not-first:pt-7 last:border-0">
      <h3 className="mb-4 text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase">{title}</h3>
      {children}
    </section>
  );
}

function GuestSteppers({ stay, update }: Omit<BarProps, "onCheck">) {
  return (
    <div className="grid gap-3">
      <Stepper label="Adults" note="Age 13+" value={stay.adults} {...LIMITS.adults} onChange={(adults) => update({ adults })} />
      <Stepper label="Children" note="Age 2–12" value={stay.children} {...LIMITS.children} onChange={(children) => update({ children })} />
    </div>
  );
}

function VillaOptions({ stay, update }: Omit<BarProps, "onCheck">) {
  const options: { slug: string | null; name: string; note: string }[] = [
    { slug: null, name: copy.anyVilla, note: copy.fromRate(dollars(cheapestRate)) },
    ...villas.map((v) => ({ slug: v.slug, name: v.name, note: copy.villaNote(dollars(v.rate), v.guests) })),
  ];

  return (
    <fieldset className="grid gap-2">
      <legend className="sr-only">{copy.villaTitle}</legend>
      {options.map((o) => {
        const selected = stay.villa === o.slug;
        return (
          <label
            key={o.slug ?? "any"}
            className={cn(
              "flex cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3 transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-saffron",
              selected ? "border-jungle bg-sage-2" : "border-line hover:border-line-2",
            )}
          >
            <input
              type="radio"
              name="villa"
              className="sr-only"
              checked={selected}
              onChange={() => update({ villa: o.slug })}
            />
            <span
              aria-hidden
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full border",
                selected ? "border-jungle bg-jungle text-white" : "border-line-2",
              )}
            >
              {selected && <Check size={12} strokeWidth={2.4} />}
            </span>
            <span className="flex flex-col">
              <span className="font-bold">{o.name}</span>
              <span className="text-[12.5px] text-ink-3">{o.note}</span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

function Result({ stay }: { stay: Stay }) {
  const free = availableVillas(stay);
  const dates = rangeLabel(stay.from, stay.to);

  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease }}
      className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm font-semibold text-jungle-3"
    >
      {free.length === 0 ? (
        copy.noneAvailable
      ) : (
        <>
          <Check size={16} strokeWidth={1.6} aria-hidden />
          {stay.villa ? copy.villaFree(villaName(stay.villa), dates) : copy.available(free.length, dates)}
          <Link to={bookHref(stay, 2)} className="link-line text-saffron-d">
            {copy.chooseVilla}
          </Link>
        </>
      )}
    </motion.p>
  );
}
