import { Frame } from "@/components/ui/Frame";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { dining, spa } from "@/content/site";
import { cn } from "@/lib/utils";

/** Dark "#dine" section: two tall cards with drifting photos, the second offset 80px lower. */
export function DiningSpa() {
  return (
    <section id="dine" aria-label="Dining and spa" className="scroll-mt-24 bg-jungle pb-24 text-cream md:pb-[140px]">
      <div className="wrap grid gap-16 md:grid-cols-2 md:gap-10">
        {[dining, spa].map((item, i) => (
          <Reveal as="article" key={item.title} className={cn("flex flex-col gap-[26px]", i === 1 && "md:mt-20")}>
            <Frame image={item.image} rounded="rounded-card" className="h-[400px] md:h-[560px]" sizes="(min-width: 768px) 50vw, 100vw" />
            <Kicker tone="gold">{item.kicker}</Kicker>
            <h2 className="text-d2">{item.title}</h2>
            <p className="text-mist">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
