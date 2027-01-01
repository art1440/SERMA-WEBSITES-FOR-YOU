"use client";

import { useEffect, useRef, type RefObject } from "react";

/** Sparks off the coals. More of them as the steak cooks. Stops off screen and in still mode. */
export function Sparks({ heat, still }: { heat: RefObject<number>; still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g || still) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const size = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.lineCap = "round";
      g.globalCompositeOperation = "lighter";
    };
    size();
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; age: number; r: number };
    const sparks: Spark[] = [];
    let raf = 0;
    let last = 0;
    let debt = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      debt += dt * (5 + 34 * heat.current);
      while (debt > 1) {
        debt -= 1;
        if (sparks.length > 110) continue;
        const phone = w < 700;
        sparks.push({ x: w * (phone ? 0.3 + Math.random() * 0.6 : 0.56 + Math.random() * 0.34), y: h * (0.62 + Math.random() * 0.24), vx: (Math.random() - 0.55) * 34, vy: -(70 + Math.random() * 190), life: 1 + Math.random() * 1.9, age: 0, r: 0.6 + Math.random() * 1.3 });
      }
      g.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age > s.life) {
          sparks.splice(i, 1);
          continue;
        }
        const t = s.age / s.life;
        s.vx += Math.sin(now / 260 + s.y / 40) * 46 * dt;
        s.vy *= 1 - 0.35 * dt;
        const x = s.x;
        const y = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        g.strokeStyle = `rgb(255 ${Math.round(190 - 110 * t)} ${Math.round(110 - 90 * t)} / ${(1 - t) * (0.55 + 0.45 * Math.sin(now / 45 + i))})`;
        g.lineWidth = s.r * 2;
        g.beginPath();
        g.moveTo(x - s.vx * 0.014, y - s.vy * 0.014);
        g.lineTo(s.x, s.y);
        g.stroke();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
    };
  }, [heat, still]);
  return still ? null : <canvas ref={ref} aria-hidden="true" />;
}
