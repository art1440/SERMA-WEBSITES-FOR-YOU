"use client";

import { useState } from "react";
import { PRICING_PAGE as P } from "@/content/site/pages";
import type { Tier } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { PlanTable } from "./home/Plans";

/** Three plain goals. Picking one marks the plan that fits, without hiding the others. */
export function PlanPicker({ locale }: { locale: Locale }) {
  const [goal, setGoal] = useState<Tier["id"]>();
  return (
    <div className="picker">
      <div className="picker-goals" role="group" aria-label={P.goalLabel[locale]}>
        <p>{P.goalLabel[locale]}</p>
        {P.goals.map((g) => (
          <button key={g.id} type="button" aria-pressed={goal === g.id} onClick={() => setGoal(g.id as Tier["id"])}>
            {g.label[locale]}
          </button>
        ))}
      </div>
      <PlanTable locale={locale} pay goal={goal} />
    </div>
  );
}
