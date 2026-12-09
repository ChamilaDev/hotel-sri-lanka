// Booking state lives in the URL (?villa=&from=&to=&adults=&children=&addons=) so refresh never loses it.
// Prices and totals always come from quote() in content/site.ts.
import { addDays, differenceInCalendarDays, eachDayOfInterval, format, isValid, parseISO } from "date-fns";
import { addons, bookedDaysJan2027, takenNights, villas, type Experience, type Villa } from "@/content/site";

export type Stay = {
  /** Villa slug, or null for "any villa" */
  villa: string | null;
  from: Date;
  to: Date;
  adults: number;
  children: number;
  addons: string[];
};

export const LIMITS = { adults: { min: 1, max: 6 }, children: { min: 0, max: 4 } } as const;

/** The default stay: Ocean Pool Villa, 15–18 January 2027, 2 adults (totals $1,869.12). */
export const DEFAULT_STAY: Stay = {
  villa: "ocean-pool-villa",
  from: new Date(2027, 0, 15),
  to: new Date(2027, 0, 18),
  adults: 2,
  children: 0,
  addons: [],
};

/** The first month the calendar can show */
export const FIRST_MONTH = new Date(2027, 0, 1);

export const isoDate = (d: Date) => format(d, "yyyy-MM-dd");

const parseDate = (value: string | null): Date | null => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const d = parseISO(value);
  return isValid(d) ? d : null;
};

const clampInt = (value: string | null, min: number, max: number, fallback: number) => {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

/** Read a stay from URL search params, falling back to the default for anything missing or invalid. */
export function parseStay(params: URLSearchParams, base: Stay = DEFAULT_STAY): Stay {
  const slug = params.get("villa");
  const villa = slug === "any" ? null : villas.some((v) => v.slug === slug) ? slug : base.villa;
  let from = parseDate(params.get("from")) ?? base.from;
  let to = parseDate(params.get("to")) ?? base.to;
  if (differenceInCalendarDays(to, from) < 1) {
    from = base.from;
    to = base.to;
  }
  const chosen = (params.get("addons") ?? "").split(",").filter((id) => addons.some((a) => a.id === id));
  return {
    villa,
    from,
    to,
    adults: clampInt(params.get("adults"), LIMITS.adults.min, LIMITS.adults.max, base.adults),
    children: clampInt(params.get("children"), LIMITS.children.min, LIMITS.children.max, base.children),
    addons: chosen,
  };
}

/** Booking flow step, kept in the URL as ?step= (1 is the default and is left out) */
export type Step = 1 | 2 | 3 | "confirmed";

export function parseStep(params: URLSearchParams): Step {
  const s = params.get("step");
  return s === "2" ? 2 : s === "3" ? 3 : s === "confirmed" ? "confirmed" : 1;
}

/** Write a stay (and optionally the step) to URL search params (children, add-ons and step only when set). */
export function stayToParams(stay: Stay, step: Step = 1): URLSearchParams {
  const p = new URLSearchParams();
  p.set("villa", stay.villa ?? "any");
  p.set("from", isoDate(stay.from));
  p.set("to", isoDate(stay.to));
  p.set("adults", String(stay.adults));
  if (stay.children) p.set("children", String(stay.children));
  if (stay.addons.length) p.set("addons", stay.addons.join(","));
  if (step !== 1) p.set("step", String(step));
  return p;
}

/** /book with the stay in the query, opening at `step` */
export const bookHref = (stay: Stay, step: Step = 1) => `/book?${stayToParams(stay, step).toString()}`;

/** /book for an experience: any villa, the default dates and, when the experience is a booking add-on, that add-on pre-selected */
export const addToStayHref = (x: Experience) => bookHref({ ...DEFAULT_STAY, villa: null, addons: x.addon ? [x.addon] : [] });

export const nightsOf = (stay: Pick<Stay, "from" | "to">) => differenceInCalendarDays(stay.to, stay.from);

/** Nights of the stay, as YYYY-MM-DD (check-in night up to the night before check-out). */
const stayNights = (from: Date, to: Date) => eachDayOfInterval({ start: from, end: addDays(to, -1) }).map(isoDate);

/** True when a villa is free for every night of the stay. */
export function isVillaFree(slug: string, from: Date, to: Date): boolean {
  const taken = takenNights[slug] ?? [];
  return !stayNights(from, to).some((night) => taken.includes(night));
}

/** Villas that fit the party and are free for the dates (optionally just the chosen one). */
export function availableVillas(stay: Stay): Villa[] {
  const guests = stay.adults + stay.children;
  return villas.filter((v) => (!stay.villa || v.slug === stay.villa) && v.guests >= guests && isVillaFree(v.slug, stay.from, stay.to));
}

/** "Fri, 15 Jan" */
export const shortDate = (d: Date) => format(d, "EEE, d MMM");

/** "15–18 January 2027", or "30 January – 2 February 2027" across months */
export function rangeLabel(from: Date, to: Date): string {
  if (from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear()) {
    return `${format(from, "d")}–${format(to, "d MMMM yyyy")}`;
  }
  if (from.getFullYear() === to.getFullYear()) return `${format(from, "d MMMM")} – ${format(to, "d MMMM yyyy")}`;
  return `${format(from, "d MMMM yyyy")} – ${format(to, "d MMMM yyyy")}`;
}

/** "2 adults", "2 adults, 1 child" */
export function guestsLabel(adults: number, children: number): string {
  const a = `${adults} ${adults === 1 ? "adult" : "adults"}`;
  return children ? `${a}, ${children} ${children === 1 ? "child" : "children"}` : a;
}

/** True when none of the stay's nights falls on a day the calendar shows as booked (January 2027 demo data). */
function isCalendarFree(from: Date, to: Date): boolean {
  return !stayNights(from, to).some((night) => {
    const d = parseISO(night);
    return d.getFullYear() === 2027 && d.getMonth() === 0 && bookedDaysJan2027.includes(d.getDate());
  });
}

/**
 * The default stay for one villa: the default dates, moved forward to the first window of the same
 * length when the villa (or the calendar) is taken on any of those nights.
 */
export function defaultStayFor(slug: string): Stay {
  const villa = villas.find((v) => v.slug === slug);
  const nights = nightsOf(DEFAULT_STAY);
  const adults = Math.min(DEFAULT_STAY.adults, villa?.guests ?? DEFAULT_STAY.adults);
  for (let shift = 0; shift < 60; shift++) {
    const from = addDays(DEFAULT_STAY.from, shift);
    const to = addDays(from, nights);
    if (isVillaFree(slug, from, to) && isCalendarFree(from, to)) return { ...DEFAULT_STAY, villa: slug, from, to, adults };
  }
  return { ...DEFAULT_STAY, villa: slug, adults };
}

/** Most guests (adults + children) the stay can have: the chosen villa's limit, or the largest villa's. */
export function guestLimit(slug: string | null): number {
  const villa = villas.find((v) => v.slug === slug);
  return villa ? villa.guests : Math.max(...villas.map((v) => v.guests));
}

/** Why a villa can't take this stay: too many guests, or taken on some of the nights. Null when it can. */
export function villaIssue(slug: string, stay: Stay): "guests" | "taken" | null {
  const villa = villas.find((v) => v.slug === slug);
  if (!villa) return "taken";
  if (stay.adults + stay.children > villa.guests) return "guests";
  return isVillaFree(slug, stay.from, stay.to) ? null : "taken";
}

/** "15–18 Jan 2027", or "30 Jan – 2 Feb 2027" across months */
export function shortRange(from: Date, to: Date): string {
  if (from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear()) return `${format(from, "d")}–${format(to, "d MMM yyyy")}`;
  return `${format(from, "d MMM")} – ${format(to, "d MMM yyyy")}`;
}
