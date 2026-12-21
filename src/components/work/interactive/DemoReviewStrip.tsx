"use client";

import { useLanguage } from "@/context/LanguageContext";
import { demoFlowCopy } from "./copy";
import { DemoReviewCard } from "./DemoStars";

export function DemoReviewStrip({
  items,
  className,
  cardClassName,
  starClassName,
}: {
  items: { quote: string; name: string; meta?: string }[];
  className?: string;
  cardClassName?: string;
  starClassName?: string;
}) {
  const { locale } = useLanguage();
  return (
    <ul className={`grid gap-4 md:grid-cols-3 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item.name}>
          <DemoReviewCard
            quote={item.quote}
            name={item.name}
            meta={item.meta}
            starsLabel={demoFlowCopy.stars[locale]}
            className={cardClassName}
            starClassName={starClassName}
          />
        </li>
      ))}
    </ul>
  );
}
