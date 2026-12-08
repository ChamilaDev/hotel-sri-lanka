# Pages and routes

| Route | Page | Reference |
|---|---|---|
| `/` | Home | reference/Main.dc.html |
| `/villas` | Villas & suites | reference/Villas.dc.html |
| `/villas/:slug` | Villa detail (Ocean Pool Villa has full content; others reuse the layout with their data) | reference/Villa.dc.html |
| `/experiences` | Experiences | reference/Experiences.dc.html |
| `/book` (`?villa=slug&from=2027-01-15&to=2027-01-18&adults=2`) | Booking flow | reference/Book.dc.html |
| `/credits` | Photo credits | — |
| `*` | 404: "Lost in the grove" with links home and to villas | — |

## Home
1. Hero (900px): layered photo parallax, kicker "Mirissa · South coast · Sri Lanka", mega H1 "Where the ocean / *slows down*", intro, scroll cue.
2. Booking bar overlapping the hero. Submitting shows "3 villas available for 15–18 January 2027. Choose your villa" and links to /book with the query.
3. Our story: kicker + spinning badge on the left; text-fill paragraph and four facts on the right.
4. Signature villa: clip-grow full-bleed image, "Ocean Pool Villa", "Step inside" button.
5. Villas: heading "Three ways to stay" and three sticky stacked cards.
6. Marquee of places.
7. Experiences (dark): heading and the horizontal sliding row of five cards.
8. Dining & Spa (dark, `#dine`): two tall cards, the second offset 80px lower.
9. Review: stars, text-fill quote, guest name, three score pills.

## Villas
Header with H1 "Choose your corner / *of the grove*" and filter chips (All, Private pool, For couples, For families). Four alternating rows (image clip-grow + text with specs, price, Details / Book). Dark "In every villa" grid of 8 amenities. Compare table (scrolls sideways on mobile). WhatsApp concierge band.

## Villa detail
Full-height hero image with breadcrumb, mega name and four spec pills. Two columns: intro (text fill), description, 9 amenities; sticky booking card (dates, guests stepper, Reserve → /book with the query, price breakdown with 10% service charge and 18% VAT, from `quote()`). Gallery mosaic (2×2 large + 4 small) with a lightbox. Dark "A day here" timeline. "Other villas".

## Experiences
Mega H1 "Go further, / *come home to the grove*", intro, category chips. Featured clip-grow banner (tea country). Grid of 8 cards (middle column offset 60px). Dark "Getting around": "When to come" month strip and animated distance bars.

## Book
Sand page. H1 "Plan your stay" and three step pills. Left: Step 1 calendar (January 2027, Monday first; booked days 2, 3, 23–25 crossed out; nightly price under each day, $520 on Fri/Sat; click check-in then check-out) and adults/children steppers. Step 2: villa radio cards with availability. Step 3: details form (react-hook-form + zod), add-on checkboxes, notes. Right: sticky summary with the villa image and live totals. Confirm → "Booking TLM-27-04816 confirmed / See you in Mirissa". Keep state in the URL query, so refresh doesn't lose it.
