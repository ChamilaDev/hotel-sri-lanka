// Photo credits for every image in public/images. Listed on the /credits page.
// Unsplash photos: Unsplash License (https://unsplash.com/license).
// Pexels photos: Pexels License (https://www.pexels.com/license/).

export type ImageCredit = {
  /** Base file name in public/images (without size suffix or extension) */
  file: string;
  /** What the photo shows, for the credits page */
  subject: string;
  photographer: string;
  /** Photographer's profile on the source site, when known */
  photographerUrl?: string;
  source: "Unsplash" | "Pexels";
  /** The photo's page on the source site */
  url: string;
  /** Present when the downloaded file is a crop of the original */
  note?: string;
};

export const imageCredits: ImageCredit[] = [
  {
    file: "sunset-stilt-fishermen",
    subject: "Stilt fishermen, south coast of Sri Lanka",
    photographer: "Vika Glitter",
    source: "Pexels",
    url: "https://www.pexels.com/photo/traditional-stilt-fishing-in-sri-lanka-waters-30076444/",
  },
  {
    file: "villa-ocean-pool",
    subject: "Infinity pool above the ocean",
    photographer: "Meg von Haartman",
    photographerUrl: "https://unsplash.com/@traveleroohlala",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-large-swimming-pool-next-to-the-ocean-L6XwCOFpom4",
  },
  {
    file: "treehouse-dusk",
    subject: "Wooden house lit up at night",
    photographer: "Jack Sparrow",
    photographerUrl: "https://unsplash.com/@jack5parrow",
    source: "Unsplash",
    url: "https://unsplash.com/photos/wooden-house-with-string-lights-at-night-r9QpJ0_QQKA",
    note: "Cropped to landscape",
  },
  {
    file: "garden-pavilion",
    subject: "Garden pavilion and lily pond",
    photographer: "Riccardo Monteleone",
    photographerUrl: "https://unsplash.com/@rx_lion",
    source: "Unsplash",
    url: "https://unsplash.com/photos/lush-garden-with-a-pond-and-gazebo-688JyvEidZo",
  },
  {
    file: "beach-house",
    subject: "House among palms on a beach",
    photographer: "Joseph Kellner",
    photographerUrl: "https://unsplash.com/@jkellner",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-house-surrounded-by-palm-trees-on-a-beach-HyyYy2KdAiI",
  },
  {
    file: "spa-frangipani",
    subject: "Frangipani floating on green water",
    photographer: "Lighten Up",
    photographerUrl: "https://unsplash.com/@lightenup_cc",
    source: "Unsplash",
    url: "https://unsplash.com/photos/yellow-plumeria-flower-on-green-water-vlKrGBYJADU",
    note: "Cropped to landscape",
  },
  {
    file: "dining-beach-night",
    subject: "Candlelit table by the ocean at dusk",
    photographer: "Tomi Saputra",
    photographerUrl: "https://unsplash.com/@udatommo",
    source: "Unsplash",
    url: "https://unsplash.com/photos/long-wooden-table-with-candles-by-the-ocean-kIXNJ5PETyM",
    note: "Cropped to landscape",
  },
  {
    file: "whale-mirissa",
    subject: "Whale tail at the surface",
    photographer: "Francesco Ungaro",
    photographerUrl: "https://unsplash.com/@francesco_ungaro",
    source: "Unsplash",
    url: "https://unsplash.com/photos/whale-tail-emerging-from-blue-ocean-waves-vdv4Vu6Ngco",
  },
  {
    file: "nine-arches-ella",
    subject: "Blue train on the Nine Arches Bridge, Ella",
    photographer: "Hendrik Cornelissen",
    photographerUrl: "https://unsplash.com/@the_bracketeer",
    source: "Unsplash",
    url: "https://unsplash.com/photos/blue-train-on-nine-arches-bridge-jpTT_SAU034",
  },
  {
    file: "sigiriya-dawn",
    subject: "Sigiriya rock above the jungle",
    photographer: "Dylan Shaw",
    photographerUrl: "https://unsplash.com/@dylanshaw",
    source: "Unsplash",
    url: "https://unsplash.com/photos/sigiriya-rock-fortress-in-sri-lanka-smUAKwMT8XA",
  },
  {
    file: "elephants-udawalawe",
    subject: "Elephants on grassland at sunset",
    photographer: "Mylon Ollila",
    photographerUrl: "https://unsplash.com/@ollila",
    source: "Unsplash",
    url: "https://unsplash.com/photos/two-grey-elephants-on-grass-plains-during-sunset-j4ocWYAP_cs",
  },
  {
    file: "mirissa-bay",
    subject: "Mirissa Beach from above",
    photographer: "Sarmat Batagov",
    photographerUrl: "https://unsplash.com/@batag_",
    source: "Unsplash",
    url: "https://unsplash.com/photos/an-aerial-view-of-a-beach-with-palm-trees-4CPF_TglMDc",
  },
  {
    file: "tea-plantation",
    subject: "Tea plantation in the mist, Nuwara Eliya",
    photographer: "Erik Esly",
    photographerUrl: "https://unsplash.com/@lensofbbb",
    source: "Unsplash",
    url: "https://unsplash.com/photos/lush-green-tea-plantation-on-a-misty-hillside-ZWdrM9IBBIE",
  },
];
