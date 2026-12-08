# Images: download real photos

The approved design uses illustrated SVG scenes (in `public/art/`) because the design tool couldn't download photos. **The built site should use real photographs.** Claude Code downloads them from free stock libraries, saves them in `public/images/`, and keeps the SVGs only as a fallback.

## Rules
- **Sources:** only **Unsplash** (unsplash.com) or **Pexels** (pexels.com). Both licenses allow free commercial use without permission.
- **Never use:** Google Images, Instagram, travel blogs, booking sites, or any real hotel's own photos (no Amanwella, Cape Weligama, Jetwing or similar). No photos with readable brand logos or identifiable faces as the main subject.
- **Download, don't hotlink.** Save each file into `public/images/` with the exact file name below. Use the source's full-size download link (for Unsplash, an `images.unsplash.com/photo-…` URL with `?w=2400&q=80&fm=jpg`).
- **Optimise** with `sharp` (dev dependency) via `scripts/optimize-images.mjs`. For each photo, create `.webp` at 2400w, 1600w and 900w, plus a `.jpg` fallback at 1600w. Use quality 78 and keep files under about 450 KB. Use `<picture>` with `srcset` and `sizes`.
- **Credit** every photo in `src/content/image-credits.ts` (file, photographer, source, page URL) and list them on a small `/credits` page linked from the footer.
- **Fallback:** the `Img` type in `content/site.ts` has `src` (photo) and `art` (SVG). If a photo is missing, `ResponsiveImage` renders the `art` SVG so nothing breaks.
- If a download is blocked (network or proxy), stop and tell me which files are missing and the page URLs you chose, so I can download them by hand into `public/images/`.

## Shot list
| File name | What it must show | Search ideas | Used on |
|---|---|---|---|
| `sunset-stilt-fishermen.jpg` | **Hero.** Stilt fishermen silhouetted on poles in the sea at sunset, warm sky. Landscape, horizon around 60% down, space above for the headline. | "stilt fishermen sri lanka sunset", "koggala stilt fishing" | Home hero, Stilt fishing card, Villa gallery |
| `villa-ocean-pool.jpg` | Infinity pool on a deck looking at the ocean, tropical, daylight, sun loungers or daybeds. | "infinity pool ocean view tropical villa", "sri lanka villa pool ocean" | Ocean Pool Villa (everywhere) |
| `treehouse-dusk.jpg` | Wooden villa or treehouse among palms at dusk, warm lit windows. | "jungle villa dusk lights", "tree house tropical night" | Jungle Treehouse, Firefly walk |
| `garden-pavilion.jpg` | Calm garden room or pavilion with a lily pond, frangipani, greenery. | "frangipani garden pavilion", "tropical garden villa pond" | Garden Pavilion |
| `beach-house.jpg` | Beach-front villa or garden opening onto a palm-lined beach. | "beach villa palm trees sri lanka", "tropical beach house garden" | Beach House |
| `spa-frangipani.jpg` | Frangipani flowers floating on water, or spa stones with flowers. Calm, dark green tones. | "frangipani water spa", "plumeria floating" | Spa, Ayurveda, Villa gallery |
| `dining-beach-night.jpg` | Dinner table on the sand at night with lanterns or string lights, ocean behind. | "beach dinner lanterns night", "candlelit dinner beach" | Dining, Cooking class |
| `whale-mirissa.jpg` | Blue whale (or whale tail) at the surface in deep blue sea. | "blue whale tail sri lanka", "whale watching mirissa" | Blue whales |
| `nine-arches-ella.jpg` | The Nine Arches Bridge near Ella, ideally with the blue train and tea or jungle around. | "nine arches bridge ella train" | Featured experience: tea country |
| `sigiriya-dawn.jpg` | Sigiriya rock above the jungle, dawn or soft light. | "sigiriya rock sunrise", "lion rock sri lanka" | Sigiriya |
| `elephants-udawalawe.jpg` | Wild elephants on grassland, golden light. | "udawalawe elephants", "sri lanka elephants safari" | Udawalawe safari |
| `mirissa-bay.jpg` | Wide view of Mirissa or a south-coast bay with palms (Coconut Tree Hill works). | "mirissa coconut tree hill", "mirissa beach palms" | Home story section background, Experiences header |
| `tea-plantation.jpg` | Rows of tea bushes on hills, mist. | "sri lanka tea plantation hills" | Experiences, map card |

Keep `public/art/hero_front.svg` (the illustrated palm silhouettes). It is used as a **foreground layer over the hero photo**, so the hero still has depth when it moves in parallax (see MOTION.md).
