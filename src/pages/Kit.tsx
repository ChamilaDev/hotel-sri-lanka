// TEMPORARY: component showcase at /kit. Remove the route and this file before launch.
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Frame } from "@/components/ui/Frame";
import { Kicker } from "@/components/ui/Kicker";
import { Marquee } from "@/components/ui/Marquee";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { SpinningBadge } from "@/components/ui/SpinningBadge";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Stepper } from "@/components/ui/Stepper";
import { TextFill } from "@/components/ui/TextFill";
import { LogoMark } from "@/components/layout/Logo";
import { amenities, badgeText, brand, experiences, places, review, villas, type Img } from "@/content/site";

const missingPhoto: Img = { src: "/images/not-downloaded-yet.jpg", art: "/art/tea.svg", alt: "Tea hills (illustration shown because the photo is missing)" };

function Section({ title, dark, children }: { title: string; dark?: boolean; children: ReactNode }) {
  return (
    <section className={dark ? "rounded-t-[40px] bg-jungle py-24 text-cream" : "py-24"}>
      <div className="wrap">
        <h2 className="text-d3 mb-10 border-b border-current/15 pb-4">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Kit() {
  const [filter, setFilter] = useState("all");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  return (
    <>
      <title>Component kit — Talmira (temporary)</title>
      <meta name="robots" content="noindex" />

      <header className="wrap pt-16 pb-8">
        <Kicker>Temporary · /kit</Kicker>
        <SplitHeadline lines={["The Talmira", <em key="em">component kit</em>]} className="text-mega mt-5" />
        <p className="text-lead mt-6 max-w-2xl">
          Every shared UI and layout piece in one place. Scroll slowly: the frames drift, text fills, cards reveal. The nav above hides on
          scroll down and returns on scroll up.
        </p>
      </header>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button arrow>Saffron</Button>
          <Button variant="dark" arrow>
            Dark
          </Button>
          <Button variant="outline">Outline</Button>
          <Button href="/villas" variant="saffron" size="sm" arrow>
            Link to /villas
          </Button>
          <Button href="#marquee" variant="dark" size="sm">
            Anchor to marquee
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-card bg-jungle p-8">
          <Button variant="white" arrow>
            White
          </Button>
          <Button variant="outline-light">Outline light</Button>
          <Button variant="saffron" size="sm">
            Saffron sm
          </Button>
        </div>
      </Section>

      <Section title="Kickers, chips and steppers">
        <div className="flex flex-wrap gap-8">
          <Kicker>Saffron on paper</Kicker>
          <Kicker tone="muted">Muted</Kicker>
          <span className="rounded-lg bg-jungle px-3 py-1">
            <Kicker as="span" tone="gold">
              Gold on jungle
            </Kicker>
          </span>
        </div>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter villas">
          {[
            ["all", "All"],
            ["pool", "Private pool"],
            ["couples", "For couples"],
            ["families", "For families"],
          ].map(([id, label]) => (
            <Chip key={id} pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </Chip>
          ))}
        </div>
        <div className="mt-10 grid max-w-md gap-3">
          <Stepper label="Adults" note="Age 13+" value={adults} min={1} max={6} onChange={setAdults} />
          <Stepper label="Children" note="Age 2–12" value={children} min={0} max={4} onChange={setChildren} />
        </div>
      </Section>

      <Section title="ResponsiveImage and Frame">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="aspect-[4/3] overflow-hidden rounded-frame">
            <ResponsiveImage image={villas[0].image} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-frame">
            <ResponsiveImage image={missingPhoto} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <p className="text-sm text-ink-2">
            Left: WebP srcset with a JPG fallback. Middle: a photo that is not downloaded, so the illustrated <code>art</code> SVG renders
            instead.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-[7fr_5fr]">
          <Frame image={villas[1].image} caption={villas[1].caption} className="aspect-[4/3]" sizes="(min-width: 768px) 58vw, 100vw" />
          <Frame image={experiences[3].image} caption="Hover to zoom" className="aspect-[3/4] md:aspect-auto" sizes="(min-width: 768px) 42vw, 100vw" />
        </div>
      </Section>

      <Section title="SplitHeadline, TextFill, SpinningBadge">
        <SplitHeadline as="h3" trigger="view" lines={["Rises when", <em key="em">scrolled into view</em>]} className="text-d1" />
        <div className="mt-16 grid gap-12 md:grid-cols-[200px_1fr]">
          <SpinningBadge text={badgeText}>
            <LogoMark size={44} className="text-saffron-d" />
          </SpinningBadge>
          <p className="text-d3 leading-[1.35] md:text-[40px]">
            <TextFill text={brand.story} />
          </p>
        </div>
        <blockquote className="mt-24 max-w-4xl font-display text-[clamp(28px,3vw,42px)] leading-[1.3] italic">
          <TextFill text={review.quote} />
        </blockquote>
      </Section>

      <Section title="Reveal and RevealGroup (80ms stagger)" dark>
        <Reveal>
          <Kicker tone="gold">Standalone reveal</Kicker>
        </Reveal>
        <RevealGroup as="ul" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a) => (
            <Reveal as="li" key={a.title} className="rounded-frame bg-jungle-2 p-6">
              <p className="font-bold">{a.title}</p>
              <p className="mt-2 text-sm text-mist">{a.text}</p>
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <section id="marquee" className="py-24" aria-label="Marquee demo">
        <Marquee items={places} />
      </section>

      <div className="h-[30vh]" />
    </>
  );
}
