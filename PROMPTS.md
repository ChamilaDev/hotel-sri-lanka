# Talmira: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`, then rename the folder from `talmira` to whatever you like.
2. Make sure `CLAUDE.md` sits directly inside that folder, not one folder deeper.
3. Open a terminal there and run `claude`. Claude Code reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. After each one, check it in the browser (`npm run dev`, usually http://localhost:5173) before pasting the next.
5. Claude Code needs internet access for prompt 2 (downloading photos). If it asks for permission to fetch web pages or run `curl`, allow it.

Tip: use plan mode (Shift+Tab twice) for prompt 1, approve the plan, then let it run. Run `/clear` between prompts if the session gets long.

---

## Prompt 1: Project setup
```
Read CLAUDE.md, IMAGES.md, MOTION.md, DESIGN.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder) with Tailwind CSS v4 via @tailwindcss/vite and the "@/" alias.
- Install react-router-dom, motion, lenis, lucide-react, react-hook-form, zod, @hookform/resolvers, date-fns, and sharp as a dev dependency.
- Replace src/index.css with design-system/globals.css. Copy design-system/motion.ts to src/lib/motion.ts and content/site.ts to src/content/site.ts. Keep public/art as it is.
- App.tsx: <MotionConfig reducedMotion="user">, the SmoothScroll (Lenis) wrapper, RouterProvider. routes.tsx with every route from PAGES.md pointing to placeholder pages.
- index.html: lang="en", title "Talmira — Boutique villas in Mirissa, Sri Lanka", theme-color #0f2a22, preconnect to Google Fonts.

Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: Download real photos
```
Follow IMAGES.md exactly. Find and download real photographs for every file in the shot list, from Unsplash or Pexels only (free licence; never Google Images, social media, travel blogs or other hotels' photos).
For each one:
1. Search the site (web search or fetch the Unsplash/Pexels search page) and pick the best photo that matches the description: beautiful, sharp, landscape, no logos, no close-up faces.
2. Download the full-size file with curl into public/images/<file name>.jpg (for Unsplash use the images.unsplash.com URL with ?w=2400&q=80&fm=jpg). Don't hotlink.
3. Record photographer, source and page URL in src/content/image-credits.ts.
Then write scripts/optimize-images.mjs with sharp: for every JPG in public/images make <name>-2400.webp, <name>-1600.webp, <name>-900.webp and <name>-1600.jpg (quality 78). Add "images:optimize" to package.json and run it.
Finally show me a table: file, photographer, source URL, final sizes. If any download fails, list it with the page URL you chose so I can download it by hand.
```

## Prompt 3: Core components
```
Build src/components/ui and src/components/layout per DESIGN.md and MOTION.md:
- ResponsiveImage (picture + WebP srcset + JPG fallback + `art` SVG fallback, width/height, lazy/eager, fetchpriority) and Frame (rounded, overflow hidden, optional caption, image drift on scroll and hover zoom).
- Button (saffron, dark, outline, white; wipe hover; arrow nudge; renders <a> or <Link> when given a href), Kicker, Chip, Stepper.
- SplitHeadline (lines in masks, rise on load), TextFill (word by word with useTextFill), Reveal (useReveal / whileInView), Marquee, SpinningBadge.
- Nav (transparent over heroes and paper after 80px, hides on scroll down, shows on scroll up; mobile menu as a full-screen jungle overlay with staggered links), Footer (newsletter form with zod, columns, giant faded wordmark, link to /credits), SmoothScroll (Lenis; respects reduced motion; anchor links scroll smoothly), PageTransition (jungle panel cover between routes), ScrollToTop.
Add a temporary /kit route showing them all. Build and lint.
```

## Prompt 4: Home
```
Open reference/Main.dc.html and build the Home page per PAGES.md with every effect from MOTION.md (1–11, 14, 15, 17, 18):
layered hero parallax (photo + hero_front.svg palms on top) with headline rise and text lift-out; booking bar with popovers (range calendar, guests stepper, villa list) that links to /book with the query; story with text fill, spinning badge and facts; signature villa clip-grow; sticky stacked villa cards; places marquee; dark experiences section with the horizontal scroll-linked slider; dining & spa cards with image drift; review with text fill and score pills.
Check it carefully at 1440, 1024, 768 and 390. Scrolling must stay at 60 fps. Build and lint.
```

## Prompt 5: Villas and villa detail
```
Open reference/Villas.dc.html and reference/Villa.dc.html.
1. /villas: header with filter chips (animate the list with layout + AnimatePresence), four alternating villa rows with clip-grow images, dark amenities grid, compare table, WhatsApp band.
2. /villas/:slug: full-height hero with breadcrumb, spec pills and lift-out; intro with text fill; amenities; sticky BookingCard (date range popover, guests stepper, live quote() breakdown, Reserve → /book with the query); gallery mosaic plus Lightbox (keyboard, swipe, focus trap); "A day here" timeline that draws on scroll; other villas. Unknown slug → 404.
Build and lint.
```

## Prompt 6: Experiences
```
Open reference/Experiences.dc.html and build /experiences per PAGES.md: mega headline, category chips filtering the grid with layout animation, featured tea-country banner with clip-grow, 8 experience cards (middle column offset, image drift, hover zoom), dark "Getting around" section with the season strip and distance bars that grow in view. "Add to my stay" buttons link to /book with the experience pre-selected as an add-on where one exists.
Build and lint.
```

## Prompt 7: Booking flow
```
Open reference/Book.dc.html and build /book per PAGES.md:
- State in the URL query (villa, from, to, adults, children, addons, step) via lib/booking.ts, so refresh and back work.
- Step 1: RangeCalendar with date-fns (January 2027 first, month arrows, Monday first, booked days crossed out and not selectable, price under each day, range highlight, keyboard arrows), adults/children steppers (villa guest limits respected).
- Step 2: villa radio cards with images and availability; the summary image crossfades when the villa changes.
- Step 3: details form with react-hook-form + zod (name, email required; phone optional), add-ons, notes. Submit → confirmation screen with the booking reference.
- Sticky summary with live quote(). The default stay must show $1,869.12.
Build and lint.
```

## Prompt 8: Credits, 404, SEO and QA
```
1. /credits page listing every photo credit from image-credits.ts; a 404 page "Lost in the grove".
2. SEO: per-route title and description, Open Graph and Twitter tags using the hero photo, Hotel JSON-LD on Home.
3. QA pass against PAGES.md, DESIGN.md, MOTION.md and the reference files:
   - Every route at 1440, 1024, 768 and 390. Fix overflow, wrapping and spacing.
   - Turn on "reduce motion" in the OS: Lenis is off, nothing moves, everything is visible.
   - Lighthouse: 90+ performance on desktop, 95+ accessibility, best practices and SEO. Hero image preloaded, others lazy, no layout shift.
   - Keyboard through every page; popovers, lightbox and mobile menu trap focus and close on Esc.
   - Totals: default stay $1,869.12; add-ons and guests change totals correctly.
   - No stray hex values in components, no any, remove /kit.
   - npm run build and npm run lint with zero warnings.
Give me a short list of what you changed.
```

## Optional prompt 9: Deploy to Vercel
```
Prepare for Vercel: add a vercel.json rewrite so client-side routes work on refresh, add long cache headers for /images and /art, confirm the build output, and give me the exact steps to deploy from GitHub.
```
