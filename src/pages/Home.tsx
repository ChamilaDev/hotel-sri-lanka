import { BookingBar } from "@/components/home/BookingBar";
import { DiningSpa } from "@/components/home/DiningSpa";
import { ExperienceSlider } from "@/components/home/ExperienceSlider";
import { Hero } from "@/components/home/Hero";
import { PlacesMarquee } from "@/components/home/PlacesMarquee";
import { Review } from "@/components/home/Review";
import { SignatureVilla } from "@/components/home/SignatureVilla";
import { Story } from "@/components/home/Story";
import { VillaStack } from "@/components/home/VillaStack";
import { brand, heroImage, home, villas } from "@/content/site";

/** The JSON escape for "<" (backslash + u003c), so no string in the JSON-LD can close its <script> tag */
const LT_ESCAPED = `${String.fromCharCode(92)}u003c`;

const ogImage = () => `${window.location.origin}${heroImage.src.replace(/\.jpg$/, "-1600.jpg")}`;

/** schema.org Hotel, for search engines */
function hotelJsonLd() {
  const rates = villas.map((v) => v.rate);
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: brand.name,
    description: home.seo.description,
    url: window.location.origin,
    image: ogImage(),
    email: brand.email,
    numberOfRooms: 22,
    priceRange: `$${Math.min(...rates)}–$${Math.max(...rates)} per night`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Coastal Road",
      addressLocality: "Mirissa",
      postalCode: "81740",
      addressCountry: "LK",
    },
  };
}

export default function Home() {
  return (
    <>
      <title>{home.seo.title}</title>
      <meta name="description" content={home.seo.description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={home.seo.title} />
      <meta property="og:description" content={home.seo.description} />
      <meta property="og:image" content={ogImage()} />
      <meta property="og:image:alt" content={heroImage.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd()).replace(/</g, LT_ESCAPED) }} />

      <Hero />
      <BookingBar />
      <Story />
      <SignatureVilla />
      <VillaStack />
      <PlacesMarquee />
      <ExperienceSlider />
      <DiningSpa />
      <Review />
    </>
  );
}
