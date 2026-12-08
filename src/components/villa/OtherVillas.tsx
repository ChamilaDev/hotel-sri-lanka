import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Frame } from "@/components/ui/Frame";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { usd, villaPage, villas } from "@/content/site";

const copy = villaPage.others;

/** "Other villas": the three villas that aren't this one. */
export function OtherVillas({ current }: { current: string }) {
  const others = villas.filter((v) => v.slug !== current);

  return (
    <section aria-labelledby="others-title" className="pt-24 pb-28 md:pt-[110px] md:pb-[120px]">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <Reveal>
            <h2 id="others-title" className="text-d2">
              {copy.title}
            </h2>
          </Reveal>
          <Reveal>
            <Link to="/villas" className="group/l link-line inline-flex items-center gap-2 font-bold">
              {copy.all}
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden className="transition-transform duration-500 ease-soft group-hover/l:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <RevealGroup as="ul" className="grid gap-10 md:grid-cols-3 md:gap-7">
          {others.map((v) => (
            <Reveal as="li" key={v.slug}>
              <Link to={`/villas/${v.slug}`} className="group flex flex-col gap-4">
                <Frame image={v.image} className="h-[300px] md:h-[380px]" rounded="rounded-[24px]" sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-d3">{v.name}</h3>
                  <span className="text-sm text-ink-2">
                    {copy.from} <b className="text-ink">{usd(v.rate).replace(".00", "")}</b>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
