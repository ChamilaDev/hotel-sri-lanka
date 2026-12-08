import type { ReactNode } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import type { Img } from "@/content/site";

type Props = {
  title: string;
  description: string;
  kicker: string;
  lines: ReactNode[];
  /** Routes with navOverlay get a photo hero so the light nav stays readable */
  hero?: Img;
  children?: ReactNode;
};

/** Temporary page shell until each page is built. Sets the route's title and description. */
export function Placeholder({ title, description, kicker, lines, hero, children }: Props) {
  const body = (
    <>
      <Kicker tone={hero ? "peach" : "saffron"}>{kicker}</Kicker>
      <SplitHeadline lines={lines} className="text-d1 mt-5" />
      <p className={hero ? "mt-6 max-w-xl text-lg text-cream" : "text-lead mt-6 max-w-xl"}>
        This page is a placeholder. The full design arrives in a later step.
      </p>
      {children}
    </>
  );

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {hero ? (
        <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-jungle text-cream">
          <div className="absolute inset-0">
            <ResponsiveImage image={hero} priority decorative />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/40 to-jungle/30" />
          <div className="wrap relative pt-40 pb-20">{body}</div>
        </section>
      ) : (
        <section className="wrap flex min-h-[70vh] flex-col justify-center py-28">{body}</section>
      )}
    </>
  );
}
