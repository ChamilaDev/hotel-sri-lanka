import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Confirmation } from "@/components/booking/Confirmation";
import { DetailsForm } from "@/components/booking/DetailsForm";
import { RangeCalendar } from "@/components/booking/RangeCalendar";
import { StepPills } from "@/components/booking/StepPills";
import { Summary } from "@/components/booking/Summary";
import { VillaChoice } from "@/components/booking/VillaChoice";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Stepper } from "@/components/ui/Stepper";
import { addons, bookPage, quote, usd, villas } from "@/content/site";
import { guestLimit, LIMITS, nightsOf, parseStay, parseStep, stayToParams, villaIssue, type Stay, type Step } from "@/lib/booking";
import { jumpToTop, scrollToElement, useLenis } from "@/lib/lenis";
import { ease } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";

const cheapest = villas.reduce((a, b) => (b.rate < a.rate ? b : a));

/**
 * Booking flow. Everything lives in the URL query (villa, from, to, adults, children, addons, step), so a refresh
 * keeps the stay and Back walks through the steps. Changing dates, guests, villa or add-ons replaces the history
 * entry; moving between steps pushes one. Prices and totals come from quote().
 */
export default function Book() {
  const [params, setParams] = useSearchParams();
  const stay = parseStay(params);
  const requested = parseStep(params);
  const villa = villas.find((v) => v.slug === stay.villa);
  const villaOk = villa !== undefined && villaIssue(villa.slug, stay) === null;
  // Details and confirmation need a villa that fits the party and is free: otherwise show the villa step.
  const step: Step = (requested === 3 || requested === "confirmed") && !villaOk ? 2 : requested;

  const write = (next: Stay, nextStep: Step, push: boolean) =>
    setParams(stayToParams(next, nextStep), { replace: !push, preventScrollReset: true });
  const update = (patch: Partial<Stay>) => write({ ...stay, ...patch }, step, false);
  const go = (next: Step) => write(stay, next, true);

  const getLenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const shownStep = useRef(step);
  // After a step change: bring the panel into view if it scrolled away, and move focus to its heading.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    if (step === "confirmed") {
      jumpToTop(getLenis);
      return;
    }
    const panel = panelRef.current;
    if (!panel) return;
    if (panel.getBoundingClientRect().top < 0) scrollToElement(getLenis, panel);
    panel.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  }, [step, getLenis]);

  const head = (
    <>
      <title>{step === "confirmed" ? bookPage.seo.confirmedTitle : bookPage.seo.title}</title>
      <meta name="description" content={bookPage.seo.description} />
    </>
  );

  if (step === "confirmed") {
    return (
      <section className="bg-sand pt-12 pb-24 md:pt-[70px] md:pb-[110px]">
        {head}
        <div className="wrap">
          <Confirmation stay={stay} />
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="book-title" className="bg-sand pt-12 pb-24 md:pt-[70px] md:pb-[110px]">
      {head}
      <div className="wrap">
        <Header step={step} onGo={go} />
        <div className="mt-11 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div ref={panelRef} className="min-h-[620px] scroll-mt-28 rounded-card border border-line bg-paper p-5 sm:p-8 md:p-10">
            <motion.div key={step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
              {step === 1 && <DatesStep stay={stay} update={update} onNext={() => go(2)} />}
              {step === 2 && <VillaStep stay={stay} villaOk={villaOk} update={update} onBack={() => go(1)} onNext={() => go(3)} />}
              {step === 3 && villa && (
                <DetailsStep
                  stay={stay}
                  total={usd(quote(villa.rate, nightsOf(stay), stay.adults, stay.addons).total)}
                  update={update}
                  onBack={() => go(2)}
                  onConfirm={() => go("confirmed")}
                />
              )}
            </motion.div>
          </div>
          <div className="lg:sticky lg:top-[112px]">
            <Summary stay={stay} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Header({ step, onGo }: { step: 1 | 2 | 3; onGo: (step: 1 | 2 | 3) => void }) {
  const delay = usePageRevealDelay();
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-2.5">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease, delay: delay + 0.1 }}>
          <Kicker>{bookPage.kicker}</Kicker>
        </motion.div>
        <SplitHeadline id="book-title" lines={[bookPage.title]} className="text-d1" />
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: delay + 0.4 }}>
        <StepPills current={step} onGo={onGo} />
      </motion.div>
    </div>
  );
}

function StepTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} tabIndex={-1} className="text-d3 outline-none">
      {children}
    </h2>
  );
}

const groupLabel = "text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase";

type StepProps = { stay: Stay; update: (patch: Partial<Stay>) => void };

function DatesStep({ stay, update, onNext }: StepProps & { onNext: () => void }) {
  const copy = bookPage.dates;
  const villa = villas.find((v) => v.slug === stay.villa);
  const limit = guestLimit(stay.villa);
  const guestsId = useId();

  return (
    <div className="flex flex-col gap-7">
      <StepTitle>{copy.title}</StepTitle>
      <div className="flex flex-col gap-3.5">
        <RangeCalendar from={stay.from} to={stay.to} rate={villa?.rate ?? cheapest.rate} onChange={(from, to) => update({ from, to })} />
        <p className="text-[12.5px] text-ink-3">{villa ? copy.pricesFor(villa.name) : copy.pricesFrom(cheapest.name)}</p>
      </div>
      <div role="group" aria-labelledby={guestsId} className="flex flex-col gap-3.5">
        <h3 id={guestsId} className={groupLabel}>
          {copy.guestsTitle}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Stepper
            label={copy.adults}
            note={copy.adultsNote}
            value={stay.adults}
            min={LIMITS.adults.min}
            max={Math.min(LIMITS.adults.max, limit - stay.children)}
            onChange={(adults) => update({ adults })}
          />
          <Stepper
            label={copy.children}
            note={copy.childrenNote}
            value={stay.children}
            min={LIMITS.children.min}
            max={Math.max(0, Math.min(LIMITS.children.max, limit - stay.adults))}
            onChange={(children) => update({ children })}
          />
        </div>
        <p className="text-[12.5px] text-ink-3">{villa ? copy.limit(villa.name, villa.guests) : copy.limitAny(limit)}</p>
      </div>
      <div className="flex justify-end">
        <Button variant="dark" arrow onClick={onNext}>
          {copy.next}
        </Button>
      </div>
    </div>
  );
}

function VillaStep({ stay, villaOk, update, onBack, onNext }: StepProps & { villaOk: boolean; onBack: () => void; onNext: () => void }) {
  const copy = bookPage.villa;
  const titleId = useId();
  return (
    <div className="flex flex-col gap-[18px]">
      <StepTitle id={titleId}>{copy.title}</StepTitle>
      <VillaChoice stay={stay} legendId={titleId} onChoose={(slug) => update({ villa: slug })} />
      <p role="status" className="text-sm font-semibold text-saffron-d empty:hidden">
        {villaOk ? "" : copy.choose}
      </p>
      <div className="mt-2.5 flex flex-wrap justify-between gap-3">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden />
          {copy.back}
        </Button>
        <Button variant="dark" arrow onClick={onNext} disabled={!villaOk}>
          {copy.next}
        </Button>
      </div>
    </div>
  );
}

function DetailsStep({ stay, total, update, onBack, onConfirm }: StepProps & { total: string; onBack: () => void; onConfirm: () => void }) {
  const titleId = useId();
  const toggle = (id: string) => {
    const on = new Set(stay.addons);
    if (on.has(id)) on.delete(id);
    else on.add(id);
    // Keep the content order, so the URL stays stable
    update({ addons: addons.filter((a) => on.has(a.id)).map((a) => a.id) });
  };

  return (
    <div className="flex flex-col gap-[26px]">
      <StepTitle id={titleId}>{bookPage.details.title}</StepTitle>
      <DetailsForm chosen={stay.addons} onToggleAddon={toggle} onBack={onBack} onConfirm={onConfirm} total={total} titleId={titleId} />
    </div>
  );
}
