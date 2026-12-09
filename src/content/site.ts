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

/** Lucide icon names used by content (mapped to components in components/villa/icons.ts) */
export type IconName =
  | "Coffee" | "Car" | "Wifi" | "ShowerHead" | "Flower2" | "Waves" | "Leaf" | "MessageCircle"
  | "BedDouble" | "Bath" | "UtensilsCrossed" | "Sun" | "Sunset" | "Trees" | "Sparkles" | "Sofa" | "ChefHat" | "Umbrella" | "Baby";

/** A gallery photo with its short caption */
export type Shot = Img & { caption: string };

export type Villa = {
  slug: string; name: string; tag: string; count: string; caption: string;
  description: string; short: string;
  size: string; guests: number; bed: string; pool: string; view: string; bathtub: string;
  /** Pool, as the compare table shows it */
  poolShort: string;
  rate: number; leftForDates: string; filters: ("pool" | "couples" | "families")[];
  image: Img; gallery: Shot[];
  /** Villa page: fourth hero pill */
  outlook: { icon: IconName; label: string };
  /** Villa page: the text-fill sentence, then the longer description */
  intro: string; details: string;
  /** Villa page: nine features */
  features: { icon: IconName; label: string }[];
  rating: { score: string; count: number };
};

const img = (name: string, art: string, alt: string): Img => ({ src: `/images/${name}.jpg`, art: `/art/${art}.svg`, alt });
const shot = (name: string, art: string, alt: string, caption: string): Shot => ({ ...img(name, art, alt), caption });

/** Home hero photo (also the Open Graph image) */
export const heroImage = img("sunset-stilt-fishermen", "stilt", "Stilt fishermen on their poles in the surf off Sri Lanka's south coast");

export const villas: Villa[] = [
  { slug: "ocean-pool-villa", name: "Ocean Pool Villa", tag: "Most loved", count: "6 villas", caption: "Cliff edge, facing west",
    short: "A pavilion on the cliff edge with an infinity pool that seems to pour straight into the bay. Sunset from bed.",
    description: "A pavilion on the cliff edge with an infinity pool that seems to pour straight into the bay. Sunset from bed, and a deck made for long breakfasts.",
    size: "120 m²", guests: 3, bed: "King bed, daybed", pool: "Private infinity pool", poolShort: "Infinity pool", view: "Ocean", bathtub: "Outdoor", rate: 480, leftForDates: "2 left for your dates", filters: ["pool", "couples"],
    image: img("villa-ocean-pool", "villa", "Infinity pool and daybeds on the deck of an Ocean Pool Villa, looking out to sea"),
    gallery: [
      shot("villa-ocean-pool", "villa", "Infinity pool and deck at midday", "The deck"),
      shot("sunset-stilt-fishermen", "stilt", "Stilt fishermen in the surf of the bay below", "Sunset"),
      shot("spa-frangipani", "spa", "Frangipani on the garden pond", "Garden bath"),
      shot("dining-beach-night", "dining", "A candlelit table by the ocean at dusk", "Private dinner"),
      shot("treehouse-dusk", "jungle", "The grove at dusk", "The grove"),
    ],
    outlook: { icon: "Sun", label: "West-facing, sunset views" },
    intro: "Six pavilions sit on the cliff edge, each turned a little to the west so the sun sets straight into your pool.",
    details: "Inside: a king bed under a high timber roof, polished cement floors that stay cool all day, and a bathroom that opens onto a walled garden with a stone tub. Outside: a 12-metre infinity pool, two daybeds, a dining pavilion and a hammock strung between coconut palms.",
    features: [
      { icon: "BedDouble", label: "King bed + daybed" }, { icon: "Bath", label: "Outdoor stone bath" }, { icon: "Waves", label: "12 m infinity pool" },
      { icon: "Coffee", label: "Breakfast on the deck" }, { icon: "Wifi", label: "Fibre Wi-Fi" }, { icon: "Car", label: "Airport transfer" },
      { icon: "UtensilsCrossed", label: "Private dining pavilion" }, { icon: "Flower2", label: "Daily yoga" }, { icon: "ShowerHead", label: "Garden shower" },
    ],
    rating: { score: "4.96", count: 218 } },
  { slug: "jungle-treehouse", name: "Jungle Treehouse", tag: "In the canopy", count: "8 villas", caption: "Raised among the palms",
    short: "Raised on stilts among the palms, with a wraparound veranda, an outdoor bath and fireflies after dark.",
    description: "Raised on stilts among the palms, with a wraparound veranda, an outdoor stone bath and fireflies after dark. Our guests’ favourite for honeymoons.",
    size: "85 m²", guests: 2, bed: "King bed", pool: "Plunge pool", poolShort: "Plunge pool", view: "Jungle canopy", bathtub: "Outdoor stone bath", rate: 320, leftForDates: "3 left", filters: ["pool", "couples"],
    image: img("treehouse-dusk", "jungle", "Jungle Treehouse lit up at dusk"),
    gallery: [
      shot("treehouse-dusk", "jungle", "The treehouse lit up among the trees at dusk", "The treehouse"),
      shot("mirissa-bay", "stilt", "Mirissa Bay and its palm-lined beach from above", "The bay"),
      shot("spa-frangipani", "spa", "A frangipani flower floating on still green water", "Stone bath"),
      shot("dining-beach-night", "dining", "A candlelit table by the ocean at dusk", "Dinner on the sand"),
      shot("sunset-stilt-fishermen", "stilt", "Stilt fishermen in the surf at sunset", "Sunset"),
    ],
    outlook: { icon: "Trees", label: "Canopy views, fireflies at night" },
    intro: "Eight treehouses stand on stilts in the oldest part of the grove, high enough to look the monkeys in the eye.",
    details: "Inside: a king bed under a palm-thatch roof, rattan blinds that roll up to the canopy, and a writing desk made from a fallen jak tree. Outside: a wraparound veranda with a hammock, a plunge pool set into the rock below and a stone bath open to the sky.",
    features: [
      { icon: "BedDouble", label: "King bed" }, { icon: "Bath", label: "Outdoor stone bath" }, { icon: "Waves", label: "Plunge pool" },
      { icon: "Coffee", label: "Breakfast on the veranda" }, { icon: "Wifi", label: "Fibre Wi-Fi" }, { icon: "Car", label: "Airport transfer" },
      { icon: "Trees", label: "Wraparound veranda" }, { icon: "Flower2", label: "Daily yoga" }, { icon: "Sparkles", label: "Firefly night walks" },
    ],
    rating: { score: "4.98", count: 342 } },
  { slug: "garden-pavilion", name: "Garden Pavilion", tag: "Garden living", count: "6 villas", caption: "Lily pond garden",
    short: "A quiet garden room with a lily pond, frangipani trees and a daybed for long afternoons with a book.",
    description: "A quiet garden room with a lily pond, frangipani trees and a daybed for long afternoons with a book. Two minutes from the spa.",
    size: "64 m²", guests: 2, bed: "King or twin beds", pool: "Lily pond garden", poolShort: "—", view: "Garden", bathtub: "Indoor", rate: 240, leftForDates: "4 left", filters: ["couples"],
    image: img("garden-pavilion", "spa", "A garden pavilion beside its lily pond, among palms"),
    gallery: [
      shot("garden-pavilion", "spa", "The pavilion beside its lily pond, among palms", "The pavilion"),
      shot("spa-frangipani", "spa", "A frangipani flower floating on still green water", "Lily pond"),
      shot("treehouse-dusk", "jungle", "The grove lit up at dusk", "The grove"),
      shot("dining-beach-night", "dining", "A candlelit table by the ocean at dusk", "Dinner on the sand"),
      shot("mirissa-bay", "stilt", "Mirissa Bay and its palm-lined beach from above", "The bay"),
    ],
    outlook: { icon: "Flower2", label: "Two minutes from the spa" },
    intro: "Six pavilions open onto walled gardens of frangipani and lily ponds, the quietest corner of Talmira.",
    details: "Inside: a king bed or two twins, louvred doors that fold right back, and a deep terrazzo bathtub. Outside: a daybed under the frangipani, your own lily pond and a path that leads straight to the spa and the cinnamon garden.",
    features: [
      { icon: "BedDouble", label: "King or twin beds" }, { icon: "Bath", label: "Terrazzo bathtub" }, { icon: "Leaf", label: "Private lily pond" },
      { icon: "Coffee", label: "Breakfast in the garden" }, { icon: "Wifi", label: "Fibre Wi-Fi" }, { icon: "Car", label: "Airport transfer" },
      { icon: "Sofa", label: "Garden daybed" }, { icon: "Flower2", label: "Daily yoga" }, { icon: "ShowerHead", label: "Outdoor rain shower" },
    ],
    rating: { score: "4.93", count: 176 } },
  { slug: "beach-house", name: "Beach House", tag: "For families", count: "2 houses", caption: "Steps from the sand",
    short: "Two bedrooms, a living pavilion and a private garden that opens onto the beach.",
    description: "Two bedrooms, a living pavilion and a private garden that opens onto the beach. Breakfast is cooked in your kitchen by a house chef.",
    size: "240 m²", guests: 6, bed: "2 king bedrooms", pool: "Private pool, beach access", poolShort: "Private pool", view: "Beach", bathtub: "Two, indoor", rate: 760, leftForDates: "Last one", filters: ["pool", "families"],
    image: img("beach-house", "stilt", "The Beach House among palm trees on the sand"),
    gallery: [
      shot("beach-house", "stilt", "The Beach House among palm trees on the sand", "The house"),
      shot("mirissa-bay", "stilt", "Mirissa Bay and its palm-lined beach from above", "The bay"),
      shot("sunset-stilt-fishermen", "stilt", "Stilt fishermen in the surf at sunset", "Sunset"),
      shot("dining-beach-night", "dining", "A candlelit table by the ocean at dusk", "Dinner on the sand"),
      shot("spa-frangipani", "spa", "A frangipani flower floating on still green water", "The garden"),
    ],
    outlook: { icon: "Umbrella", label: "Garden gate to the beach" },
    intro: "Two houses stand at the foot of the grove, where the lawn runs out and the sand begins.",
    details: "Inside: two king bedrooms with their own bathrooms, a living pavilion with a long teak table, and a kitchen where your house chef cooks breakfast to order. Outside: a private pool, a shaded lawn for the children and a garden gate that opens straight onto Mirissa beach.",
    features: [
      { icon: "BedDouble", label: "Two king bedrooms" }, { icon: "Bath", label: "Two bathrooms" }, { icon: "Waves", label: "Private pool" },
      { icon: "ChefHat", label: "House chef for breakfast" }, { icon: "Wifi", label: "Fibre Wi-Fi" }, { icon: "Car", label: "Airport transfer" },
      { icon: "Umbrella", label: "Direct beach access" }, { icon: "Sofa", label: "Living pavilion" }, { icon: "Baby", label: "Cots on request" },
    ],
    rating: { score: "4.97", count: 89 } },
];

export const amenities: { icon: IconName; title: string; text: string }[] = [
  { icon: "Coffee", title: "Breakfast your way", text: "Sri Lankan or Western, served on your veranda" },
  { icon: "Car", title: "Airport transfer", text: "Private car from Colombo, with king coconut on arrival" },
  { icon: "Wifi", title: "Fast Wi-Fi", text: "Fibre throughout, even by the pool" },
  { icon: "ShowerHead", title: "Outdoor rain shower", text: "Open to the sky in every villa" },
  { icon: "Flower2", title: "Daily yoga", text: "Sunrise sessions in the pavilion" },
  { icon: "Waves", title: "Surfboards & snorkels", text: "Borrow anything, any time" },
  { icon: "Leaf", title: "No single-use plastic", text: "Glass bottles, filtered spring water" },
  { icon: "MessageCircle", title: "WhatsApp concierge", text: "From 7am to 11pm, every day" },
];

export type Experience = {
  slug: string; name: string; category: "Ocean" | "Wildlife" | "Culture" | "Wellness";
  description: string; duration: string; season: string; price: string; image: Img; featured?: boolean;
  /** Shorter text for the grid card, when the description is long */
  short?: string;
  /** Booking add-on id (see `addons`), when this experience can be added to a stay */
  addon?: "whale" | "dinner" | "tea";
};
export const experiences: Experience[] = [
  { slug: "blue-whales", name: "Blue whales at dawn", category: "Ocean", description: "Mirissa is one of the best places on earth to see blue whales. Small boat, marine biologist on board.", duration: "5 hours", season: "Nov – Apr", price: "from $90", addon: "whale", image: img("whale-mirissa", "whale", "A whale tail rising from the deep blue sea") },
  { slug: "stilt-fishing", name: "Stilt fishing at sunset", category: "Culture", description: "Meet the stilt fishermen of Koggala, try the pole yourself and stay for the sunset.", duration: "2 hours", season: "All year", price: "from $45", image: img("sunset-stilt-fishermen", "stilt", "Stilt fishermen on their poles in the surf") },
  { slug: "sigiriya", name: "Sigiriya at first light", category: "Culture", description: "Climb the 5th-century Lion Rock before the crowds, with a historian as your guide.", duration: "Full day", season: "All year", price: "from $260", image: img("sigiriya-dawn", "sigiriya", "Sigiriya rock rising above the jungle") },
  { slug: "udawalawe", name: "Udawalawe safari", category: "Wildlife", description: "Herds of wild elephants on the grasslands, in an open jeep with a naturalist.", duration: "Full day", season: "All year", price: "from $180", image: img("elephants-udawalawe", "elephants", "Wild elephants on the grassland at sunset") },
  { slug: "ayurveda", name: "Ayurveda retreat", category: "Wellness", description: "Three to seven days of treatments, yoga and food planned by our resident doctor.", duration: "3–7 days", season: "All year", price: "from $120 / day", image: img("spa-frangipani", "spa", "A frangipani flower floating on still green water") },
  { slug: "cooking", name: "Cooking on the beach", category: "Culture", description: "Shop at Weligama market with our chef, then cook curries over a coconut-husk fire.", duration: "4 hours", season: "All year", price: "from $75", image: img("dining-beach-night", "dining", "A candlelit table by the sea at dusk") },
  { slug: "fireflies", name: "Firefly night walk", category: "Wildlife", description: "Our gardener leads you through the grove after dark: fireflies, frogs and loris.", duration: "90 minutes", season: "All year", price: "Complimentary", image: img("treehouse-dusk", "jungle", "A wooden house glowing among the trees at night") },
  { slug: "tea-country", name: "Tea country & Nine Arches", category: "Culture", description: "Take the blue train through the hill country to Ella, walk the tea estates with a fourth-generation planter, and watch the 9:30 cross the Nine Arches Bridge.", duration: "2 days", season: "All year", price: "from $340", addon: "tea", short: "The blue train to Ella, a tea estate walk and the famous bridge.", image: img("nine-arches-ella", "tea", "A blue train crossing the Nine Arches Bridge between tea hills near Ella"), featured: true },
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

/** Experiences page */
export const experiencesPage = {
  seo: {
    title: "Experiences — Talmira, Mirissa",
    description: "Blue whales at dawn, tea country by train, Sigiriya at first light and wild elephants: days out from the grove, planned by our concierge.",
  },
  kicker: "Experiences · Planned by our concierge",
  title: ["Go further,", "come home to the grove"],
  intro: "Whales at dawn, tea country by train, a rock fortress at first light. We arrange the drivers, guides and picnics, then have dinner waiting when you get back.",
  filterLabel: "Filter experiences",
  categories: ["All", "Ocean", "Wildlife", "Culture", "Wellness"] as const,
  heading: (cat: string) => (cat === "All" ? "All experiences" : `${cat} experiences`),
  count: (n: number) => `${n} ${n === 1 ? "experience" : "experiences"}`,
  add: "Add to my stay",
  addOf: (name: string) => `Add ${name} to my stay`,
  featured: {
    slug: "tea-country",
    label: "Featured experience",
    kicker: "Featured · Overnight",
    title: "Tea country & the Nine Arches",
    text: "Take the blue train through the hill country to Ella, walk the tea estates with a fourth-generation planter, and watch the 9:30 cross the Nine Arches Bridge. Back by the next evening.",
    facts: ["2 days, 1 night", "First-class train seats", "Private guide"],
    price: "from $340",
    per: "per person",
  },
  around: {
    kicker: "Getting around",
    title: ["How far from", "Talmira"],
    text: "Every trip includes a private air-conditioned car and a driver who knows where the good roti stops are.",
    seasons: { kicker: "When to come", label: "Season by month", dry: "Dry season & whales", green: "Green season, quieter beaches" },
    distancesLabel: "Travel times from Talmira",
  },
};

/** Villas page */
export const villasPage = {
  seo: {
    title: "Villas & suites — Talmira, Mirissa",
    description: "Ocean pool villas, jungle treehouses, garden pavilions and a beach house in a coconut grove above Mirissa Bay. Compare sizes, pools and prices.",
  },
  kicker: "Villas & suites · 22 in total",
  title: ["Choose your corner", "of the grove"],
  filterLabel: "Filter villas",
  filters: [
    { id: "all", label: "All villas" },
    { id: "pool", label: "Private pool" },
    { id: "couples", label: "For couples" },
    { id: "families", label: "For families" },
  ] as const,
  showing: (n: number) => `Showing ${n} ${n === 1 ? "villa type" : "villa types"}`,
  priceLabel: "From, per night, breakfast included",
  details: "Details",
  book: "Book",
  detailsOf: (name: string) => `Details of the ${name}`,
  bookOf: (name: string) => `Book the ${name}`,
  amenities: { kicker: "In every villa", title: "The small things, done well", lead: "Included with every stay, whichever villa you choose." },
  compare: {
    title: "Compare villas",
    caption: "Size, guests, pool, view, bathtub and price of each villa",
    scrollHint: "Swipe sideways to see every villa",
    rows: { size: "Size", guests: "Guests", pool: "Pool", view: "View", bathtub: "Bathtub", from: "From" },
  },
  concierge: {
    title: "Not sure which villa suits you?",
    text: "Message our concierge. A real person replies within the hour, 7am to 11pm.",
    cta: "Chat on WhatsApp",
    // Demo site: opens WhatsApp with the message ready and lets the visitor choose who to send it to.
    href: `https://wa.me/?text=${encodeURIComponent("Hello Talmira, which villa would suit us?")}`,
  },
};

/** Villa detail page */
export const villaPage = {
  seo: { title: (v: Villa) => `${v.name} — Talmira, Mirissa`, description: (v: Villa) => v.short },
  breadcrumb: { label: "Breadcrumb", home: "Home", villas: "Villas" },
  kicker: "The villa",
  featuresLabel: "In the villa",
  booking: {
    label: "Book this villa",
    perNight: "/ night",
    rating: (score: string, count: number) => `Rated ${score} out of 5 from ${count} reviews`,
    checkIn: "Check-in",
    checkOut: "Check-out",
    calendarTitle: "Choose your dates",
    guests: "Guests",
    guestsNote: (max: number) => `Up to ${max} guests`,
    reserve: "Reserve this villa",
    note: (freeUntil: string) => `You won’t be charged yet · Free cancellation until ${freeUntil}`,
    taken: "This villa is taken on some of these nights. Try other dates.",
    breakdownLabel: "Price for your stay",
    nights: (rate: string, n: number) => `${rate} × ${n} ${n === 1 ? "night" : "nights"}`,
    service: "Service charge (10%)",
    vat: "VAT (18%)",
    total: "Total",
  },
  gallery: {
    title: "Gallery",
    viewAll: "View all photos",
    open: (alt: string) => `Open photo: ${alt}`,
    viewer: "Photo viewer",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    position: (i: number, n: number) => `${i} / ${n}`,
  },
  day: { kicker: "A day here", title: ["From sunrise to", "stilt fishermen"], lead: "How most of our guests spend their first day. Change any of it with one WhatsApp message." },
  others: { title: "Other villas", all: "All villas", from: "from" },
};

/** Book page */
export const bookPage = {
  seo: {
    title: "Book your stay — Talmira, Mirissa",
    description: "Choose your dates, villa and extras. Best rate when you book direct with Talmira.",
    confirmedTitle: "Booking confirmed — Talmira, Mirissa",
  },
  kicker: "Book direct · Best rate guaranteed",
  title: "Plan your stay",
  stepsLabel: "Booking steps",
  steps: ["Dates & guests", "Villa", "Your details"],
  stepPrefix: (n: number) => `Step ${n}: `,
  done: "done",
  dates: {
    title: "Choose your dates",
    pricesFor: (villa: string) => `Prices shown are for the ${villa}. Crossed-out dates are fully booked.`,
    pricesFrom: (villa: string) => `Prices shown are for the ${villa}, our lowest rate. Crossed-out dates are fully booked.`,
    guestsTitle: "Who is coming",
    adults: "Adults",
    adultsNote: "Age 13+",
    children: "Children",
    childrenNote: "Age 2–12",
    limit: (villa: string, n: number) => `The ${villa} sleeps up to ${n}. For more guests, choose another villa in the next step.`,
    limitAny: (n: number) => `Our largest villa sleeps up to ${n}.`,
    next: "Choose your villa",
  },
  villa: {
    title: "Choose your villa",
    perNight: "per night",
    meta: (v: Villa) => `${v.size} · ${v.poolShort === "—" ? v.pool : v.poolShort} · Up to ${v.guests} guests`,
    taken: "Taken on some of your nights",
    tooSmall: (n: number) => `Sleeps up to ${n}, too small for your party`,
    choose: "Choose a villa that is free for your dates to continue.",
    back: "Back",
    next: "Your details",
  },
  details: {
    title: "Your details",
    name: "Full name",
    namePlaceholder: "Amaya Perera",
    nameError: "Please enter your full name.",
    email: "Email",
    emailPlaceholder: "you@example.com",
    emailError: "Please enter a valid email address.",
    phone: "Phone or WhatsApp",
    optional: "optional",
    phonePlaceholder: "+94 77 123 4567",
    phoneError: "Please enter a valid phone number, or leave it empty.",
    arrival: "Arrival time",
    arrivals: [
      { value: "unsure", label: "Not sure yet" },
      { value: "morning", label: "Morning" },
      { value: "afternoon", label: "Afternoon" },
      { value: "evening", label: "Evening" },
    ] as const,
    addonsLegend: "Add to your stay",
    notes: "Anything we should know?",
    notesPlaceholder: "Celebrations, dietary needs, a cot for the baby…",
    notesError: "Please keep your note under 600 characters.",
    back: "Back",
    submit: (total: string) => `Confirm booking · ${total}`,
  },
  summary: {
    label: "Your stay",
    dates: "Dates",
    nights: (n: number) => `${n} ${n === 1 ? "night" : "nights"}`,
    guests: "Guests",
    room: (rate: string, n: number) => `${rate} × ${n} ${n === 1 ? "night" : "nights"}`,
    extras: "Experiences",
    service: "Service charge (10%)",
    vat: "VAT (18%)",
    total: "Total",
    cancel: "Free cancellation until 14 days before arrival",
    perk: "Booking direct: a sunset cocktail and late check-out",
    noVilla: "Choose your villa in step 2 to see the total.",
    noVillaCaption: "Your villa",
    noVillaImage: img("mirissa-bay", "stilt", "Mirissa Bay and its palm-lined beach from above"),
  },
  confirmed: {
    kicker: (ref: string) => `Booking ${ref} confirmed`,
    title: "See you in Mirissa",
    text: "We’ve sent the details to your email. Your concierge, Nimali, will message you on WhatsApp a week before you arrive to plan transfers and your first dinner.",
    recapLabel: "Your booking",
    experiences: "Plan experiences",
    home: "Back to home",
  },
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
