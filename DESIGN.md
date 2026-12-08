# Design

**Feel:** a calm, sun-warmed boutique resort. Big photography, generous space, elegant serif headlines, slow confident motion. Real Sri Lankan details (stilt fishermen, hoppers, kithul treacle, king coconut, tea country), not generic "tropical".
**Avoid:** glassmorphism, neon, purple gradients, emoji, stock-icon clutter, cramped cards, carousels with dots everywhere.

## Colour (tokens in `globals.css`)
| Token | Hex | Use |
|---|---|---|
| paper / sand / sand-2 | #fbf7f0 / #f4ede1 / #eadfcd | page / soft sections, booking page / placeholders |
| line / line-2 | #e1d6c3 / #cbbda4 | dividers / inputs, outline buttons |
| ink / ink-2 / ink-3 | #1a1f1c / #4b514b / #6a6f66 | text |
| jungle / jungle-2 / jungle-3 | #0f2a22 / #183a30 / #24503f | dark sections (experiences, dining, footer), primary dark button |
| mist | #b9c4b6 | body text on jungle |
| saffron / saffron-d | #c8642c / #a14c1c | main CTA bg (white bold text) / saffron text on paper |
| gold | #d8a24a | kickers, stars and lines on jungle |

## Type
- **Cormorant Garamond 500** (italic for the emotional half of headlines: "Where the ocean *slows down*"). **Manrope** 400–800 for everything else.
- Mega clamp(64–148px)/0.92 · D1 clamp(48–92px) · D2 clamp(38–64px) · D3 34px · Kicker 12.5px/700, 0.22em tracking, uppercase · Lead 19px/1.7 · Body 16px.

## Layout
Max width 1320px, 40px padding (20px mobile). Sections 110–150px apart. Dark sections have 40px rounded top corners. Radius: frames 22–28px, buttons fully round, inputs underline-only.

## Components
- **Nav:** logo (circle mark with a palm and horizon + "TALMIRA" in spaced serif caps) · Villas · Experiences · Dining & Spa · Our story · "EN · USD" · "Book your stay" button. Transparent over heroes, paper when scrolled.
- **Buttons:** pill, 52px (sm 42). Saffron (white text) → wipes to jungle. Dark (jungle) → wipes to saffron-d. Outline (currentColor). White (on photos).
- **Booking bar:** paper, radius 28, big float shadow. Four field buttons (label in tiny caps, value in 24px serif): Check-in, Check-out, Guests, Villa. Then a 64px saffron button. Each field opens a popover (date range calendar, guests stepper, villa list).
- **Villa stack card:** 7/5 split, image left, text right; alternating backgrounds (sand, jungle-2, warm clay #ead8c0); kicker "01 · Most loved", D2 name, description, specs row with icons, price "From $480" in serif, View villa button.
- **Experience card:** tall 3:4-ish frame with a season pill, D3 title, one line, footer row with duration, season and price.
- **Frames:** overflow hidden, caption in white tiny caps bottom-left.
- **Booking summary card:** image header with villa name, line items, serif total, cancellation and booking-direct perks.
- **Footer:** jungle; newsletter row with a large serif line; four columns; a huge faded "TALMIRA" wordmark; legal row.

## Accessibility
Real buttons and links, labelled fields, `aria-pressed` on filter chips, `role="radio"` on villa choices, focus rings in saffron, alt text from content, 4.5:1 contrast (use saffron-d for text on paper; saffron only behind bold white text of 14px+).
