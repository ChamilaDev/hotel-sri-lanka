# Motion and scroll effects

The goal is a "wow" scroll experience that still feels calm and expensive. Use **motion/react** (`useScroll`, `useTransform`, `motion.*`) for every scroll-linked effect, so it works in all browsers. Use **Lenis** for smooth scrolling (duration 1.2, smooth wheel, sync with motion through `requestAnimationFrame`). Helpers are in `design-system/motion.ts`.

All easing is `cubic-bezier(.16,1,.3,1)`. Animate only `transform`, `opacity`, `clip-path` and `filter`. Wrap the app in `<MotionConfig reducedMotion="user">`. When reduced motion is on, also disable Lenis and render every scroll effect in its final state.

## Effects, page by page
| # | Effect | Where | Spec |
|---|---|---|---|
| 1 | **Layered hero parallax** | Home hero | Background photo `sunset-stilt-fishermen` (scale 1.18 → 1 over 2.6 s on load, then moves down 0 → 150px over the first 900px of scroll). `hero_front.svg` palm layer on top moves 0 → 340px (faster), giving depth. Optional: an extra mid layer from the SVG set (`hero_fish.svg`) at 230px. |
| 2 | **Hero text lift-out** | Home, Villa hero | Hero copy fades to 0 and moves up 80px, scale 0.96, over the first 700px of scroll. |
| 3 | **Headline line rise** | Every H1 | Each line sits in an overflow-hidden mask and rises from 110%, 1.3 s, 120 ms apart. Kicker fades in, intro fades up 30px. |
| 4 | **Booking bar float-in** | Home | Fades up after the headline (delay 1.1 s) and overlaps the hero by 64px. |
| 5 | **Text fill** | Home story, review quote, Villa intro | Split into words; each word goes from 18% to 100% ink as the paragraph scrolls from 85% to 45% of the viewport (`useTextFill`). |
| 6 | **Clip-grow image** | Home signature villa, Experiences featured, Villas list images | Starts as a rounded inset card (`inset(14% 12%)`, radius 40) and opens to full bleed while the image inside scales 1.35 → 1 (`useClipGrow`). |
| 7 | **Stacked sticky cards** | Home villas | Cards `position: sticky` at top 110 / 134 / 158px. As the next card covers it, the previous one scales to 0.9 and darkens to brightness 0.55 (`useStackCard`). |
| 8 | **Image drift** | All framed photos | Frame overflow hidden, image scaled 1.16, moves −8% → 8% on Y while in view (`useImageDrift`). Hover: scale 1.06 over 1.6 s. |
| 9 | **Place-name marquee** | Home | Huge italic serif names with a sun icon between, CSS marquee 38 s, pauses on hover. |
| 10 | **Horizontal slide** | Home experiences | Row of 440px cards moves from 8% to −38% on X while the dark section scrolls through (`useHorizontalSlide`). Below 768px, switch to a swipeable scroll-snap row. |
| 11 | **Reveal** | Kickers, headings, cards, list items | Fade up 70px while entering the viewport (`useReveal`) or `whileInView` with once: true. Stagger siblings by 80 ms. |
| 12 | **Timeline draw** | Villa "A day here" | Vertical gold line scales from 0 to 1 (origin top) as the list scrolls; each dot fills when its item reaches 60% of the viewport. |
| 13 | **Distance bars** | Experiences | Gold bars grow from 0 to their width when in view, staggered 80 ms. |
| 14 | **Spinning badge** | Home story | Circular text "SINCE 2019 · MIRISSA · SRI LANKA" rotates slowly (24 s), and adds a little rotation from scroll velocity. |
| 15 | **Button wipe** | All buttons | Colour wipes up from the bottom (0.6 s), arrow nudges 4px right. |
| 16 | **Page transitions** | Route changes | Cover in jungle green: a panel slides up (0.5 s), the route changes, then the panel slides away and the next H1 lines rise. Scroll to top while covered. |
| 17 | **Scroll cue** | Home hero | Mouse outline with a dot bobbing down, hides after the first 100px of scroll. |
| 18 | **Nav on scroll** | All pages | Over the hero the nav is transparent with light text. After 80px it becomes paper with a hairline border and dark text (0.4 s). It hides on scroll down and shows on scroll up. |
| 19 | **Lightbox** | Villa gallery | Opens with fade + scale 0.96 → 1. Arrow keys and swipe change photos with a crossfade. Esc closes. |

Performance: lazy-load below-the-fold images, `will-change: transform` only on the hero layers, and keep everything at 60 fps on a mid-range laptop.
