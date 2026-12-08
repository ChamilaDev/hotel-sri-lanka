import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { villasPage } from "@/content/site";

const copy = villasPage.concierge;

/** Sand band: "Not sure which villa suits you?" with a WhatsApp link. */
export function ConciergeBand() {
  return (
    <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-5 rounded-card bg-sand px-6 py-8 md:px-10 md:py-9">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-d3">{copy.title}</h2>
        <p className="text-ink-2">{copy.text}</p>
      </div>
      <Button href={copy.href} target="_blank" rel="noopener noreferrer" arrow>
        {copy.cta}
      </Button>
    </Reveal>
  );
}
