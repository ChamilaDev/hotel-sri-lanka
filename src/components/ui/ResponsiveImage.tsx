import { useState, type ImgHTMLAttributes } from "react";
import { imageManifest } from "@/content/image-manifest";
import type { Img } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes" | "alt" | "width" | "height" | "loading"> & {
  image: Img;
  /** `sizes` for the WebP srcset. Defaults to full viewport width. */
  sizes?: string;
  /** Above the fold (the hero): eager loading and fetchpriority="high". Otherwise lazy. */
  priority?: boolean;
  /** Decorative image: empty alt. */
  decorative?: boolean;
};

/** "/images/villa-ocean-pool.jpg" → "villa-ocean-pool" */
const baseName = (src: string) => src.replace(/^.*\//, "").replace(/\.(jpe?g|png|webp)$/i, "");

/**
 * A photo as <picture>: WebP at 900/1600/2400w, a 1600w JPG fallback, real width/height to avoid
 * layout shift. If the photo is missing (not in the manifest) or fails to load, it renders the
 * illustrated `art` SVG instead.
 */
export function ResponsiveImage({ image, sizes = "100vw", priority = false, decorative = false, className, ...rest }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const name = baseName(image.src);
  const meta = imageManifest[name];
  const alt = decorative ? "" : image.alt;
  const imgClass = cn("block h-full w-full object-cover", className);

  if (!meta || failedSrc === image.src) {
    return (
      <img
        src={image.art}
        alt={alt}
        width={meta?.width ?? 1600}
        height={meta?.height ?? 1067}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={imgClass}
        {...rest}
      />
    );
  }

  const srcSet = meta.webp.map(([suffix, width]) => `/images/${name}-${suffix}.webp ${width}w`).join(", ");

  return (
    <picture className="contents">
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={`/images/${name}-1600.jpg`}
        alt={alt}
        width={meta.width}
        height={meta.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        onError={() => setFailedSrc(image.src)}
        className={imgClass}
        {...rest}
      />
    </picture>
  );
}
