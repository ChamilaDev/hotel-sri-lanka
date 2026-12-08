# Reference designs

The approved Talmira screens, exported from the design canvas. Open any `.dc.html` file in Chrome. Each one loads `ht.css` and the illustrated scenes in `art/`. In Chrome, the scroll effects play when you scroll the page.

| File | Route |
|---|---|
| Main.dc.html | / |
| Villas.dc.html | /villas |
| Villa.dc.html | /villas/:slug |
| Experiences.dc.html | /experiences |
| Book.dc.html | /book |
| Nav.dc.html, Footer.dc.html | shared nav and footer |

These are a visual and copy reference only:
- The illustrations stand in for real photos. The built site uses downloaded photos (see `IMAGES.md`).
- The scroll effects here use CSS scroll timelines, which only some browsers support. The build uses motion/react, which works in every browser (see `MOTION.md`).
- `{{…}}`, `<sc-for>`, `<sc-if>` and `<dc-import>` are the canvas's template syntax. Each page's data is in the script at the bottom of its file, cleaned up in `content/site.ts`.
