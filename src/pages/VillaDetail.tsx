import { useParams } from "react-router-dom";
import { BookingCard } from "@/components/villa/BookingCard";
import { DayTimeline } from "@/components/villa/DayTimeline";
import { Gallery } from "@/components/villa/Gallery";
import { icons } from "@/components/villa/icons";
import { OtherVillas } from "@/components/villa/OtherVillas";
import { VillaHero } from "@/components/villa/VillaHero";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { TextFill } from "@/components/ui/TextFill";
import { villaPage, villas, type Villa } from "@/content/site";
import NotFound from "./NotFound";

export default function VillaDetail() {
  const { slug } = useParams();
  const villa = villas.find((v) => v.slug === slug);
  if (!villa) return <NotFound />;

  const title = villaPage.seo.title(villa);
  const description = villaPage.seo.description(villa);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${window.location.origin}${villa.image.src.replace(/\.jpg$/, "-1600.jpg")}`} />
      <meta property="og:image:alt" content={villa.image.alt} />

      {/* Keyed by slug so the booking card and gallery start fresh when moving between villas */}
      <VillaHero key={`hero-${villa.slug}`} villa={villa} />
      <Intro key={`intro-${villa.slug}`} villa={villa} />
      <Gallery key={`gallery-${villa.slug}`} images={villa.gallery} />
      <DayTimeline />
      <OtherVillas current={villa.slug} />
    </>
  );
}

/** Two columns: intro (text fill), description and nine features; the sticky booking card. */
function Intro({ villa }: { villa: Villa }) {
  return (
    <section aria-labelledby="intro-title" className="py-20 md:pt-[100px] md:pb-20">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-7">
          <Reveal>
            <Kicker as="h2" id="intro-title">
              {villaPage.kicker}
            </Kicker>
          </Reveal>
          <p className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.2] font-medium">
            <TextFill text={villa.intro} />
          </p>
          <Reveal as="p" className="text-lead">
            {villa.details}
          </Reveal>
          <RevealGroup
            as="ul"
            aria-label={villaPage.featuresLabel}
            className="grid gap-x-6 gap-y-[18px] border-y border-line py-7 text-sm font-semibold sm:grid-cols-2 md:grid-cols-3"
          >
            {villa.features.map((f) => {
              const Icon = icons[f.icon];
              return (
                <Reveal as="li" key={f.label} y={30} className="flex items-center gap-2.5">
                  <Icon size={20} strokeWidth={1.6} aria-hidden className="shrink-0 text-ink-3" />
                  {f.label}
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
        <div className="lg:sticky lg:top-[112px]">
          <Reveal y={40}>
            <BookingCard villa={villa} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
