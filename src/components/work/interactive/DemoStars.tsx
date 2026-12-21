"use client";

type Props = {
  quote: string;
  name: string;
  meta?: string;
  starsLabel: string;
  className?: string;
  starClassName?: string;
};

/** Compact 5-star review card used on the demo strips. */
export function DemoReviewCard({ quote, name, meta, starsLabel, className, starClassName }: Props) {
  return (
    <figure className={className}>
      <p className={`flex gap-0.5 ${starClassName ?? ""}`} aria-label={starsLabel}>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} aria-hidden="true">
            ★
          </span>
        ))}
      </p>
      <blockquote className="mt-3 text-[1.0625rem] leading-snug">
        <p>{`“${quote}”`}</p>
      </blockquote>
      <figcaption className="mt-3 text-[0.875rem] font-semibold">
        {name}
        {meta ? <span className="font-normal opacity-80"> · {meta}</span> : null}
      </figcaption>
    </figure>
  );
}
