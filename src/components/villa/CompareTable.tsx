import { Reveal } from "@/components/ui/Reveal";
import { usd, villas, villasPage, type Villa } from "@/content/site";

const copy = villasPage.compare;
/** Columns from smallest to largest, as in the approved design */
const cols = [...villas].sort((a, b) => a.rate - b.rate);
const rows: { label: string; value: (v: Villa) => string }[] = [
  { label: copy.rows.size, value: (v) => v.size },
  { label: copy.rows.guests, value: (v) => String(v.guests) },
  { label: copy.rows.pool, value: (v) => v.poolShort },
  { label: copy.rows.view, value: (v) => v.view },
  { label: copy.rows.bathtub, value: (v) => v.bathtub },
  { label: copy.rows.from, value: (v) => usd(v.rate).replace(".00", "") },
];

const cell = "px-3 py-4 text-left align-baseline";

/** Compare table: one column per villa. Scrolls sideways on narrow screens (the region is focusable for keyboards). */
export function CompareTable() {
  return (
    <div>
      <Reveal>
        <h2 id="compare-title" className="text-d2 mb-9">
          {copy.title}
        </h2>
      </Reveal>
      <Reveal>
        <div
          role="region"
          aria-labelledby="compare-title"
          tabIndex={0}
          data-lenis-prevent-horizontal
          className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0"
        >
          <table className="w-full min-w-[820px] border-collapse text-[15px]">
            <caption className="sr-only">{copy.caption}</caption>
            <thead>
              <tr>
                <td className={`${cell} border-b border-ink`} />
                {cols.map((v) => (
                  <th key={v.slug} scope="col" className={`${cell} border-b border-ink font-display text-2xl font-medium`}>
                    {v.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className={`${cell} border-b border-line text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase`}>
                    {r.label}
                  </th>
                  {cols.map((v) => (
                    <td key={v.slug} className={`${cell} border-b border-line`}>
                      {r.value(v)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <p className="mt-3 text-[12.5px] text-ink-3 md:hidden">{copy.scrollHint}</p>
    </div>
  );
}
