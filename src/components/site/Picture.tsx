import { PICTURE_VERSION } from "@/content/site/pictures";
import type { Locale } from "@/i18n/types";
import type { Picture as Pic } from "@/content/site/types";
import { asset } from "@/lib/asset";

const src = (p: Pic, w: number, ext: string) => asset(`/media/site/${p.name}-${PICTURE_VERSION}-${w}.${ext}`);
const set = (p: Pic, ext: string) => p.widths.map((w) => `${src(p, w, ext)} ${w}w`).join(", ");

/** Responsive photo: AVIF, then WebP. The box keeps its shape from `ratio` before the file arrives. */
export function Picture({
  pic,
  locale,
  sizes,
  eager,
  className,
  decorative,
}: {
  pic: Pic;
  locale: Locale;
  sizes: string;
  eager?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  const w = pic.widths[0];
  const mid = pic.widths[Math.min(1, pic.widths.length - 1)];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set(pic, "avif")} sizes={sizes} />
      <img
        src={src(pic, mid, "webp")}
        srcSet={set(pic, "webp")}
        sizes={sizes}
        width={w}
        height={Math.round(w / pic.ratio)}
        alt={decorative ? "" : pic.alt[locale]}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        style={pic.focus ? { objectPosition: pic.focus } : undefined}
      />
    </picture>
  );
}
