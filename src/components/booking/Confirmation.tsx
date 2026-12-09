import { Check } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { bookingRef, bookPage, quote, usd, villas } from "@/content/site";
import { guestsLabel, nightsOf, shortRange, type Stay } from "@/lib/booking";
import { ease } from "@/lib/motion";

const copy = bookPage.confirmed;

/** "Booking TLM-27-04816 confirmed / See you in Mirissa", with a short recap. Focus moves to the heading. */
export function Confirmation({ stay }: { stay: Stay }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const villa = villas.find((v) => v.slug === stay.villa);
  const total = villa ? usd(quote(villa.rate, nightsOf(stay), stay.adults, stay.addons).total) : null;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const recap = [villa?.name, shortRange(stay.from, stay.to), guestsLabel(stay.adults, stay.children)].filter(Boolean);

  return (
    <div className="mx-auto flex max-w-[760px] flex-col items-center gap-[22px] py-12 text-center md:pt-[70px] md:pb-10">
      <motion.span
        aria-hidden
        className="grid size-24 place-items-center rounded-full bg-jungle text-white"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease }}
      >
        <Check size={40} strokeWidth={1.6} />
      </motion.span>
      <Kicker>{copy.kicker(bookingRef)}</Kicker>
      <motion.h1
        ref={headingRef}
        tabIndex={-1}
        className="text-d1 outline-none"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
      >
        {copy.title}
      </motion.h1>
      <p className="text-lead">{copy.text}</p>
      <section aria-label={copy.recapLabel} className="flex flex-wrap justify-center gap-x-5 gap-y-1 rounded-card bg-paper px-6 py-4 text-sm">
        {recap.map((item) => (
          <span key={item}>{item}</span>
        ))}
        {total && (
          <span>
            {bookPage.summary.total} <b>{total}</b>
          </span>
        )}
      </section>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/experiences" variant="dark" arrow>
          {copy.experiences}
        </Button>
        <Button href="/" variant="outline">
          {copy.home}
        </Button>
      </div>
    </div>
  );
}
