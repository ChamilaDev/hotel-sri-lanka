import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AmenityGrid } from "@/components/villa/AmenityGrid";
import { CompareTable } from "@/components/villa/CompareTable";
import { ConciergeBand } from "@/components/villa/ConciergeBand";
import { VillaRow } from "@/components/villa/VillaRow";
import { Chip } from "@/components/ui/Chip";
import { Kicker } from "@/components/ui/Kicker";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { villas, villasPage } from "@/content/site";
import { ease } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";

type Filter = (typeof villasPage.filters)[number]["id"];

export default function Villas() {
  const [filter, setFilter] = useState<Filter>("all");
  const delay = usePageRevealDelay();
  const list = villas.filter((v) => filter === "all" || v.filters.includes(filter));

  return (
    <>
      <title>{villasPage.seo.title}</title>
      <meta name="description" content={villasPage.seo.description} />
      <meta property="og:title" content={villasPage.seo.title} />
      <meta property="og:description" content={villasPage.seo.description} />

      <section aria-labelledby="villas-title" className="pt-[150px] pb-14 md:pt-[178px] md:pb-[70px]">
        <div className="wrap">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease, delay: delay + 0.1 }}>
            <Kicker>{villasPage.kicker}</Kicker>
          </motion.div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
            <SplitHeadline
              id="villas-title"
              lines={[villasPage.title[0], <em key="em">{villasPage.title[1]}</em>]}
              className="text-d1 max-w-[820px]"
            />
            <motion.div
              role="group"
              aria-label={villasPage.filterLabel}
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease, delay: delay + 0.5 }}
            >
              {villasPage.filters.map((f) => (
                <Chip key={f.id} pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </Chip>
              ))}
            </motion.div>
          </div>
          <p aria-live="polite" className="sr-only">
            {villasPage.showing(list.length)}
          </p>
        </div>
      </section>

      <section className="pb-24 md:pb-[100px]">
        <div className="wrap flex flex-col gap-20 lg:gap-[110px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((v, i) => (
              <VillaRow key={v.slug} villa={v} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </section>

      <AmenityGrid />

      <section aria-labelledby="compare-title" className="pt-24 pb-28 md:pt-[110px] md:pb-[120px]">
        <div className="wrap">
          <CompareTable />
          <ConciergeBand />
        </div>
      </section>
    </>
  );
}
