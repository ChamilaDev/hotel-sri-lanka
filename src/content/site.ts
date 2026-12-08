// Talmira site content.
// Fictional resort for a portfolio demo. Prices in USD per night, breakfast included.
// Image paths point to /images/... (real photos Claude Code downloads, see IMAGES.md).
// Every image also has an `art` fallback: the illustrated SVG in /art/ from the approved design.

export type Img = { src: string; art: string; alt: string };

export const brand = {
  name: "Talmira",
  tagline: "Where the ocean slows down",
  location: "Mirissa · South coast · Sri Lanka",
  address: ["Talmira, Coastal Road", "Mirissa 81740, Sri Lanka"],
  email: "stay@talmira.lk",
  since: 2019,
  facts: [
    { value: "22", label: "private villas and suites" },
    { value: "4 ha", label: "of coconut grove and garden" },
    { value: "7 min", label: "walk to Mirissa beach" },
    { value: "2h 40", label: "by road from Colombo airport" },
  ],
  story:
    "Twenty-two villas hidden in an old coconut grove above Mirissa Bay. Wake to monkeys on the roof, swim before breakfast, and end the day watching the stilt fishermen against a burning sky.",
};

/** Main navigation and the shared footer */
export const nav = {
  links: [
    { label: "Villas", to: "/villas" },
    { label: "Experiences", to: "/experiences" },
    { label: "Dining & Spa", to: "/#dine" },
    { label: "Our story", to: "/#story" },
  ],
  locale: "EN · USD",
  cta: { label: "Book your stay", to: "/book" },
  menu: { open: "Open menu", close: "Close menu", label: "Menu" },
};

export const footer = {
  newsletter: {
    kicker: "Newsletter",
    title: "Letters from the coast, four times a year.",
    label: "Email address",
    placeholder: "Your email address",
    submit: "Subscribe",
    done: "Subscribed",
    invalid: "Please enter a valid email address.",
    thanks: "Thank you. Our first letter from the coast is on its way.",
  },
  blurb: "22 villas in a coconut grove above Mirissa Bay, on the south coast of Sri Lanka.",
  visit: { kicker: "Visit", directions: "Get directions", mapUrl: "https://www.google.com/maps/search/?api=1&query=Mirissa%2C%20Sri%20Lanka" },
  contact: { kicker: "Contact" },
  explore: {
    kicker: "Explore",
    links: [
      { label: "Villas", to: "/villas" },
      { label: "Experiences", to: "/experiences" },
      { label: "Book your stay", to: "/book" },
    ],
  },
  wordmark: "TALMIRA",
  legal: "Talmira Resort. All rights reserved.",
  credits: { label: "Photo credits", to: "/credits" },
  demo: "A fictional resort, designed and built as a portfolio project.",
};

/** Circular text on the spinning badge in the story section */
export const badgeText = `SINCE ${brand.since} · MIRISSA · SRI LANKA · `;

export const SERVICE_CHARGE = 0.1; // 10%
export const VAT = 0.18; // 18%, applied on room + extras + service charge

export type Villa = {
  slug: string; name: string; tag: string; count: string; caption: string;
  description: string; short: string;
  size: string; guests: number; bed: string; pool: string; view: string; bathtub: string;
  rate: number; leftForDates: string; filters: ("pool" | "couples" | "families")[];
  image: Img; gallery: Img[];
};

const img = (name: string, art: string, alt: string): Img => ({ src: `/images/${name}.jpg`, art: `/art/${art}.svg`, alt });

/** Home hero photo (also the Open Graph image) */
export const heroImage = img("sunset-stilt-fishermen", "stilt", "Stilt fishermen on their poles in the surf off Sri Lanka's south coast");

export const villas: Villa[] = [
  { slug: "ocean-pool-villa", name: "Ocean Pool Villa", tag: "Most loved", count: "6 villas", caption: "Cliff edge, facing west",
    short: "A pavilion on the cliff edge with an infinity pool that seems to pour straight into the bay. Sunset from bed.",
    description: "A pavilion on the cliff edge with an infinity pool that seems to pour straight into the bay. Sunset from bed, and a deck made for long breakfasts.",
    size: "120 m²", guests: 3, bed: "King bed, daybed", pool: "Private infinity pool", view: "Ocean", bathtub: "Outdoor", rate: 480, leftForDates: "2 left for your dates", filters: ["pool", "couples"],
    image: img("villa-ocean-pool", "villa", "Infinity pool and daybeds on the deck of an Ocean Pool Villa, looking out to sea"),
    gallery: [
      img("villa-ocean-pool", "villa", "Infinity pool and deck at midday"), img("sunset-stilt-fishermen", "stilt", "Stilt fishermen in the surf of the bay below"),
      img("spa-frangipani", "spa", "Frangipani on the garden pond"), img("dining-beach-night", "dining", "A candlelit table by the ocean at dusk"), img("treehouse-dusk", "jungle", "The grove at dusk") ] },
  { slug: "jungle-treehouse", name: "Jungle Treehouse", tag: "In the canopy", count: "8 villas", caption: "Raised among the palms",
    short: "Raised on stilts among the palms, with a wraparound veranda, an outdoor bath and fireflies after dark.",
    description: "Raised on stilts among the palms, with a wraparound veranda, an outdoor stone bath and fireflies after dark. Our guests’ favourite for honeymoons.",
    size: "85 m²", guests: 2, bed: "King bed", pool: "Plunge pool", view: "Jungle canopy", bathtub: "Outdoor stone bath", rate: 320, leftForDates: "3 left", filters: ["pool", "couples"],
    image: img("treehouse-dusk", "jungle", "Jungle Treehouse lit up at dusk"), gallery: [] },
  { slug: "garden-pavilion", name: "Garden Pavilion", tag: "Garden living", count: "6 villas", caption: "Lily pond garden",
    short: "A quiet garden room with a lily pond, frangipani trees and a daybed for long afternoons with a book.",
    description: "A quiet garden room with a lily pond, frangipani trees and a daybed for long afternoons with a book. Two minutes from the spa.",
    size: "64 m²", guests: 2, bed: "King or twin beds", pool: "Lily pond garden", view: "Garden", bathtub: "Indoor", rate: 240, leftForDates: "4 left", filters: ["couples"],
    image: img("garden-pavilion", "spa", "A garden pavilion beside its lily pond, among palms"), gallery: [] },
  { slug: "beach-house", name: "Beach House", tag: "For families", count: "2 houses", caption: "Steps from the sand",
    short: "Two bedrooms, a living pavilion and a private garden that opens onto the beach.",
    description: "Two bedrooms, a living pavilion and a private garden that opens onto the beach. Breakfast is cooked in your kitchen by a house chef.",
    size: "240 m²", guests: 6, bed: "2 king bedrooms", pool: "Private pool, beach access", view: "Beach", bathtub: "Two, indoor", rate: 760, leftForDates: "Last one", filters: ["pool", "families"],
    image: img("beach-house", "stilt", "The Beach House among palm trees on the sand"), gallery: [] },
];

export const amenities = [
  { icon: "Coffee", title: "Breakfast your way", text: "Sri Lankan or Western, served on your veranda" },
  { icon: "Car", title: "Airport transfer", text: "Private car from Colombo, with king coconut on arrival" },
  { icon: "Wifi", title: "Fast Wi-Fi", text: "Fibre throughout, even by the pool" },
  { icon: "ShowerHead", title: "Outdoor rain shower", text: "Open to the sky in every villa" },
  { icon: "Flower2", title: "Daily yoga", text: "Sunrise sessions in the pavilion" },
  { icon: "Waves", title: "Surfboards & snorkels", text: "Borrow anything, any time" },
  { icon: "Leaf", title: "No single-use plastic", text: "Glass bottles, filtered spring water" },
  { icon: "MessageCircle", title: "WhatsApp concierge", text: "From 7am to 11pm, every day" },
] as const;

export type Experience = {
  slug: string; name: string; category: "Ocean" | "Wildlife" | "Culture" | "Wellness";
  description: string; duration: string; season: string; price: string; image: Img; featured?: boolean;
};
export const experiences: Experience[] = [
  { slug: "blue-whales", name: "Blue whales at dawn", category: "Ocean", description: "Mirissa is one of the best places on earth to see blue whales. Small boat, marine biologist on board.", duration: "5 hours", season: "Nov – Apr", price: "from $90", image: img("whale-mirissa", "whale", "A whale tail rising from the deep blue sea") },
  { slug: "stilt-fishing", name: "Stilt fishing at sunset", category: "Culture", description: "Meet the stilt fishermen of Koggala, try the pole yourself and stay for the sunset.", duration: "2 hours", season: "All year", price: "from $45", image: img("sunset-stilt-fishermen", "stilt", "Stilt fishermen on their poles in the surf") },
  { slug: "sigiriya", name: "Sigiriya at first light", category: "Culture", description: "Climb the 5th-century Lion Rock before the crowds, with a historian as your guide.", duration: "Full day", season: "All year", price: "from $260", image: img("sigiriya-dawn", "sigiriya", "Sigiriya rock rising above the jungle") },
  { slug: "udawalawe", name: "Udawalawe safari", category: "Wildlife", description: "Herds of wild elephants on the grasslands, in an open jeep with a naturalist.", duration: "Full day", season: "All year", price: "from $180", image: img("elephants-udawalawe", "elephants", "Wild elephants on the grassland at sunset") },
  { slug: "ayurveda", name: "Ayurveda retreat", category: "Wellness", description: "Three to seven days of treatments, yoga and food planned by our resident doctor.", duration: "3–7 days", season: "All year", price: "from $120 / day", image: img("spa-frangipani", "spa", "A frangipani flower floating on still green water") },
  { slug: "cooking", name: "Cooking on the beach", category: "Culture", description: "Shop at Weligama market with our chef, then cook curries over a coconut-husk fire.", duration: "4 hours", season: "All year", price: "from $75", image: img("dining-beach-night", "dining", "A candlelit table by the sea at dusk") },
  { slug: "fireflies", name: "Firefly night walk", category: "Wildlife", description: "Our gardener leads you through the grove after dark: fireflies, frogs and loris.", duration: "90 minutes", season: "All year", price: "Complimentary", image: img("treehouse-dusk", "jungle", "A wooden house glowing among the trees at night") },
  { slug: "tea-country", name: "Tea country & Nine Arches", category: "Culture", description: "Take the blue train through the hill country to Ella, walk the tea estates with a fourth-generation planter, and watch the 9:30 cross the Nine Arches Bridge.", duration: "2 days", season: "All year", price: "from $340", image: img("nine-arches-ella", "tea", "A blue train crossing the Nine Arches Bridge between tea hills near Ella"), featured: true },
];

export const distances = [
  { place: "Mirissa beach", time: "7 min walk", pct: 4 }, { place: "Weligama surf bay", time: "20 min", pct: 9 },
  { place: "Galle Fort", time: "50 min", pct: 20 }, { place: "Udawalawe National Park", time: "2 h", pct: 40 },
  { place: "Colombo airport", time: "2 h 40", pct: 52 }, { place: "Ella & the Nine Arches", time: "3 h 30", pct: 68 }, { place: "Sigiriya", time: "5 h 30", pct: 100 },
];
/** Dry season and whale season on the south coast: Nov – Apr */
export const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => ({ m, dry: [0, 1, 2, 3, 10, 11].includes(i) }));

export const dayAtTalmira = [
  { time: "6:30 am", title: "Sunrise yoga", text: "In the open pavilion above the bay, with the monkeys watching." },
  { time: "8:00 am", title: "Breakfast on your deck", text: "Egg hoppers, buffalo curd with kithul treacle, and fruit from the grove." },
  { time: "10:30 am", title: "Snorkel at Secret Beach", text: "A ten-minute tuk-tuk ride. We pack the fins and the king coconuts." },
  { time: "2:00 pm", title: "Ayurveda massage", text: "Ninety minutes in the cinnamon garden, then a long nap." },
  { time: "5:45 pm", title: "Stilt fishermen at sunset", text: "Watch them come in from the shallows at Koggala, the island’s classic view." },
  { time: "7:30 pm", title: "Dinner under the stars", text: "Crab curry at a table on the sand, lit by lanterns." },
];

export const dining = {
  kicker: "Dining · Kadé", title: "Dinner on the sand, when the fishermen come home",
  text: "Crab curry, jackfruit, tuna caught that morning in Mirissa harbour, and hoppers made to order. Our chef cooks over coconut husk fire on the beach every Friday.",
  image: img("dining-beach-night", "dining", "A long candlelit table beside the sea at dusk"),
};
export const spa = {
  kicker: "Spa · Ayurveda", title: "An Ayurveda spa in the old cinnamon garden",
  text: "Treatments by our resident Ayurveda doctor, with oils pressed in Galle. Start with a consultation, end with a herbal steam and king coconut water.",
  image: img("spa-frangipani", "spa", "A frangipani flower floating on still green water"),
};

export const review = {
  quote: "We came for three nights and stayed for nine. The staff remembered how we took our tea by the second morning, and the sunsets from the treehouse ruined every other view for us.",
  by: "Hannah & Tom", detail: "Stayed in the Jungle Treehouse, March 2026",
  scores: [{ score: "4.9", label: "Guest rating, 1,284 stays" }, { score: "96%", label: "would come back" }, { score: "44", label: "guests at most, never crowded" }],
};

export const places = ["Mirissa", "Weligama", "Galle Fort", "Ella", "Sigiriya", "Udawalawe"];

/** Home page copy */
export const home = {
  seo: {
    title: "Talmira — Boutique villas in Mirissa, Sri Lanka",
    description:
      "Twenty-two private villas in an old coconut grove above Mirissa Bay on Sri Lanka's south coast. Infinity pools, treehouses, Ayurveda and blue whales at dawn.",
  },
  hero: {
    lines: ["Where the ocean", "slows down"],
    intro: "Twenty-two villas in a coconut grove above Mirissa Bay. Barefoot luxury, the Sri Lankan way.",
    scrollCue: "Scroll",
  },
  bookingBar: {
    label: "Check availability",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    villa: "Villa",
    anyVilla: "Any villa",
    submit: "Check availability",
    updated: "Updated",
    done: "Done",
    chooseVilla: "Choose your villa",
    noneAvailable: "Nothing free for those dates. Try moving them by a day or two.",
    available: (count: number, dates: string) => `${count} ${count === 1 ? "villa" : "villas"} available for ${dates}.`,
    villaFree: (villa: string, dates: string) => `${villa} is free for ${dates}.`,
    fromRate: (rate: string) => `From ${rate} a night`,
    villaNote: (rate: string, guests: number) => `${rate} a night · up to ${guests} guests`,
    calendarTitle: "Choose your dates",
    guestsTitle: "Who is coming",
    villaTitle: "Choose a villa",
  },
  story: { kicker: "Our story" },
  signature: { kicker: "Signature villa", slug: "ocean-pool-villa", cta: "Step inside" },
  villas: {
    kicker: "Villas & suites",
    title: "Three ways to stay",
    lead: "Every villa has its own garden or pool, an outdoor rain shower and a hammock with your name on it.",
    slugs: ["ocean-pool-villa", "jungle-treehouse", "garden-pavilion"],
    from: "From, per night",
    cta: "View villa",
  },
  experiences: {
    kicker: "Beyond the villa",
    title: ["The whole island,", "one day at a time"],
    cta: "All experiences",
    items: [
      { slug: "blue-whales", meta: "Half day · From Mirissa harbour" },
      { slug: "tea-country", meta: "Overnight · Ella by train" },
      { slug: "sigiriya", meta: "Full day · Climb the Lion Rock" },
      { slug: "udawalawe", meta: "Full day · Wild elephants" },
      { slug: "stilt-fishing", meta: "2 hours · Koggala beach" },
    ],
  },
  review: { label: "Guest reviews", stars: "Rated 5 out of 5" },
};

/** Booking */
export const addons = [
  { id: "whale", name: "Blue whales at dawn", note: "per person", perPerson: 90 },
  { id: "dinner", name: "Sunset dinner on the sand", note: "for two", flat: 140 },
  { id: "tea", name: "Tea country overnight", note: "per person", perPerson: 340 },
] as const;
export const bookedDaysJan2027 = [2, 3, 23, 24, 25];
/**
 * Demo availability: nights (YYYY-MM-DD) already taken, per villa. The Beach House is taken mid-January,
 * so the default stay (15–18 January 2027) shows "3 villas available" as in PAGES.md.
 */
export const takenNights: Record<string, string[]> = {
  "beach-house": ["2027-01-16", "2027-01-17"],
};
export const weekendRate = (base: number) => base + 40; // Ocean Pool Villa: $480 weekdays, $520 Fri/Sat nights shown on the calendar
export const bookingRef = "TLM-27-04816";

export type Quote = { nights: number; room: number; extras: number; service: number; vat: number; total: number };
export function quote(rate: number, nights: number, adults: number, chosen: string[]): Quote {
  const room = rate * nights;
  const extras = addons.reduce((s, a) => s + (chosen.includes(a.id) ? ("flat" in a ? a.flat : a.perPerson * adults) : 0), 0);
  const service = (room + extras) * SERVICE_CHARGE;
  const vat = (room + extras + service) * VAT;
  return { nights, room, extras, service, vat, total: room + extras + service + vat };
}
export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
// quote(480, 3, 2, []) → total $1,869.12 (room $1,440 + service $144 + VAT $285.12)
