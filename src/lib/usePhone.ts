"use client";

import { useLayoutEffect, useState } from "react";

/**
 * True on phone-width viewports. Starts false so the server HTML matches the
 * first client render, then syncs before paint.
 */
export function usePhone(query = "(max-width: 760px)") {
  const [phone, setPhone] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return phone;
}
