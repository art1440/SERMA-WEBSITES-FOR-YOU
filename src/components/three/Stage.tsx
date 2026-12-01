"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMotionPause } from "@/context/MotionPauseContext";
import { useScene } from "@/context/SceneContext";

/**
 * The thread shader is its own script, loaded after first paint. It is not part of the hero bundle.
 */
const LightThreads = dynamic(() => import("./LightThreads").then((m) => m.LightThreads), { ssr: false });

/**
 * Fixed, full-screen backdrop behind the transparent chapters.
 * Layer order (back → front): sky base → light threads (whole page) → soft edge light.
 * Every section sits on a translucent ink wash, so the threads glow faintly through.
 *
 * The hero is an opaque WebGL2 field that covers the screen. While it does, the threads
 * stay paused (one still frame, no second animation loop). They start as soon as the hero
 * no longer fills the view, which is before the sections that show them are really on screen.
 */
export function Stage() {
  const { reduce, desktop } = useScene();
  const { paused } = useMotionPause();
  const [ready, setReady] = useState(false);
  const [heroCovers, setHeroCovers] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home");
    let idleId = 0;
    let usedIdle = false;
    const arm = () => setReady(true);
    if (!hero) {
      setHeroCovers(false);
      arm();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        const covers = entry.isIntersecting && entry.intersectionRatio > 0.92;
        setHeroCovers(covers);
        if (!covers) arm();
      },
      { threshold: [0, 0.92, 1] },
    );
    io.observe(hero);
    if (typeof window.requestIdleCallback === "function") {
      usedIdle = true;
      idleId = window.requestIdleCallback(arm, { timeout: 1500 });
    } else {
      idleId = window.setTimeout(arm, 600);
    }
    return () => {
      io.disconnect();
      if (usedIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
    };
  }, []);

  if (reduce) return null;

  return (
    // h-lvh: the backdrop keeps the large-viewport height, so the phone URL bar sliding in/out
    // never resizes (and re-renders) the threads canvas mid-scroll.
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-screen h-lvh overflow-hidden">
      {/* Base ground (morning sky in light, deep navy in dark), with a soft blue light pooling from the top right. */}
      <div
        className="absolute inset-0 bg-ink"
        style={{
          backgroundImage:
            "radial-gradient(90% 70% at 85% 0%, rgb(var(--amber) / 0.55), transparent 70%), radial-gradient(70% 60% at 0% 100%, rgb(var(--sand) / 0.7), transparent 70%)",
        }}
      />

      {/* Light threads run behind every section; translucent sections let them glow through. */}
      {ready ? <LightThreads paused={paused || heroCovers} desktop={desktop} /> : null}

      {/* Soft sky-blue edge light (static): frames the scene without darkening it. */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 55% 50%, transparent 55%, rgb(var(--ink-500) / 0.55) 100%)" }}
      />
    </div>
  );
}
