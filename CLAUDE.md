# Talmira — project rules for Claude Code

Talmira is the website of a (fictional) 22-villa boutique resort above Mirissa Bay on Sri Lanka's south coast. Prices in USD.
It is **front-end only**: no backend, no real booking engine or payments. Content lives in `src/content/site.ts`. Booking runs on client state and the URL; the confirmation is simulated.

## The two priorities
1. **Real, beautiful photography.** Download real photos from Unsplash or Pexels into `public/images/` before building pages. Follow `IMAGES.md` exactly (shot list, licences, optimisation, credits). Never hotlink and never use another hotel's photos.
2. **"Wow" scroll motion that stays smooth.** Every effect in `MOTION.md`, built with motion/react + Lenis, 60 fps, with reduced-motion support.

## Read these first
- `IMAGES.md`: photos to download and how.
- `MOTION.md`: every animation and scroll effect, with numbers.
- `DESIGN.md`: colours, type, components.
- `PAGES.md`: routes and sections.
- `design-system/globals.css` → `src/index.css` · `design-system/motion.ts` → `src/lib/motion.ts` · `content/site.ts` → `src/content/site.ts`
- `public/art/*.svg`: the illustrated scenes from the approved design. Use them as fallbacks; `hero_front.svg` is also the foreground palm layer of the hero.
- `reference/*.dc.html`: the approved designs as HTML. Open them in a browser (they load `reference/ht.css` and `reference/art/`) and match layout, spacing and copy. The canvas preview shows the scroll effects only in Chrome; your build must work everywhere.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **motion** (`motion/react`) and **lenis**
- **React Router v7**
- **lucide-react** icons (stroke 1.6)
- **react-hook-form + zod** (booking details, newsletter)
- **date-fns** (booking calendar)
- **sharp** (dev only) for `scripts/optimize-images.mjs`
- No UI kit. Small hand-built components.

## Folder structure
```
public/images/        downloaded + optimised photos (see IMAGES.md)
public/art/           illustrated SVG fallbacks
scripts/              download-images.mjs (optional helper), optimize-images.mjs
src/
  main.tsx, App.tsx, routes.tsx, index.css
  content/site.ts, content/image-credits.ts
  lib/motion.ts, lib/booking.ts (URL state + quote), lib/utils.ts
  components/layout/  Nav, MobileMenu, Footer, SmoothScroll (Lenis), PageTransition, ScrollToTop
  components/ui/      Button (wipe), Kicker, SplitHeadline, TextFill, Reveal, Marquee, Chip, Stepper, ResponsiveImage, Frame, SpinningBadge
  components/home/    Hero (layered parallax), BookingBar (+ popovers), Story, SignatureVilla (clip-grow), VillaStack, PlacesMarquee, ExperienceSlider, DiningSpa, Review
  components/villa/   VillaRow, AmenityGrid, CompareTable, BookingCard, Gallery, Lightbox, DayTimeline
  components/experiences/ ExperienceCard, FeaturedBanner, DistanceBars, SeasonStrip
  components/booking/ StepPills, RangeCalendar, VillaChoice, DetailsForm, Summary, Confirmation
  pages/              Home, Villas, VillaDetail, Experiences, Book, Credits, NotFound
```

## Rules
- Content only from `src/content/site.ts`. Prices and totals come from `quote()` (10% service charge, then 18% VAT). The default stay (Ocean Pool Villa, 3 nights, 2 adults) must total $1,869.12.
- Theme tokens only (`bg-jungle`, `text-saffron-d`, `text-gold`…). No stray hex values in components.
- Every image goes through `ResponsiveImage` (`<picture>` with WebP srcset, JPG fallback, the `art` SVG if the photo is missing, width/height to avoid layout shift, lazy below the fold, `fetchpriority="high"` for the hero).
- Accessibility: one H1 per page, landmarks, real buttons/links, labelled inputs, alt text from content, visible saffron focus rings, 4.5:1 contrast, a "Skip to content" link, lightbox and popovers trap focus and close on Esc.
- Responsive at 1440, 1024, 768 and 390. On mobile: hero parallax is lighter (half the depths), the experience slider becomes a scroll-snap row, sticky stacked cards become normal cards, and the booking bar becomes a single "Check availability" button that opens a bottom sheet.
- SEO: title and description per route, Open Graph image (the hero photo), and `Hotel` JSON-LD on the home page.
- After each step run `npm run build` and `npm run lint` and fix every error. No `any`.
