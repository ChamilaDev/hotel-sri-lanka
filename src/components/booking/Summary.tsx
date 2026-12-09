import { Gift, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { bookPage, quote, usd, villas } from "@/content/site";
import { guestsLabel, nightsOf, shortRange, type Stay } from "@/lib/booking";
import { ease } from "@/lib/motion";

const copy = bookPage.summary;
const dollars = (n: number) => usd(n).replace(".00", "");

/** Sticky summary: villa photo (crossfades when the villa changes), dates, guests and the live quote(). */
export function Summary({ stay }: { stay: Stay }) {
  const villa = villas.find((v) => v.slug === stay.villa);
  const nights = nightsOf(stay);
  const q = villa ? quote(villa.rate, nights, stay.adults, stay.addons) : null;
  const image = villa?.image ?? copy.noVillaImage;

  return (
    <aside aria-label={copy.label} className="overflow-hidden rounded-card border border-line bg-paper">
      <div className="relative h-[180px] overflow-hidden bg-sand-2 md:h-[210px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={villa?.slug ?? "none"}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <ResponsiveImage image={image} decorative sizes="400px" />
          </motion.div>
        </AnimatePresence>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <p className="absolute bottom-4 left-5 text-[12.5px] font-bold tracking-[0.16em] text-white uppercase">{villa?.name ?? copy.noVillaCaption}</p>
      </div>

      <div className="flex flex-col gap-3 p-6 text-sm md:p-[26px]">
        <dl className="flex flex-col gap-3">
          <Row label={copy.dates} value={<b>{`${shortRange(stay.from, stay.to)} · ${copy.nights(nights)}`}</b>} />
          <Row label={copy.guests} value={<b>{guestsLabel(stay.adults, stay.children)}</b>} />
        </dl>
        {q && villa ? (
          <dl aria-live="polite" className="flex flex-col gap-3 border-t border-line pt-3">
            <Row label={copy.room(dollars(villa.rate), nights)} value={usd(q.room)} />
            {q.extras > 0 && <Row label={copy.extras} value={usd(q.extras)} />}
            <Row label={copy.service} value={usd(q.service)} />
            <Row label={copy.vat} value={usd(q.vat)} />
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
              <dt className="font-bold">{copy.total}</dt>
              <dd className="font-display text-[32px] leading-none tabular-nums">{usd(q.total)}</dd>
            </div>
          </dl>
        ) : (
          <p className="border-t border-line pt-3 text-ink-2">{copy.noVilla}</p>
        )}
        <p className="mt-1 flex items-center gap-2 text-[12.5px] text-ink-2">
          <ShieldCheck size={16} strokeWidth={1.6} aria-hidden className="shrink-0" />
          {copy.cancel}
        </p>
        <p className="flex items-center gap-2 text-[12.5px] text-ink-2">
          <Gift size={16} strokeWidth={1.6} aria-hidden className="shrink-0" />
          {copy.perk}
        </p>
      </div>
    </aside>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink-2">{label}</dt>
      <dd className="text-right tabular-nums">{value}</dd>
    </div>
  );
}
