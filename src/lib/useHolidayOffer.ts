"use client";

import { useEffect, useState } from "react";
import { offerActive } from "@/data/pricing";

/**
 * False on the server and the first client render, so static HTML never depends on the clock.
 * After mount, true only while the holiday offer is still on. The visible cards do not use this:
 * both prices are in the HTML and the head script hides the sale before first paint.
 */
export function useHolidayOffer(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(offerActive());
  }, []);
  return on;
}
