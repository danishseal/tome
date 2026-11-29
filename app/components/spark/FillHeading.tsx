"use client";

import { useEffect, useRef } from "react";
import { RevealHeading } from "./RevealHeading";

const LINES = ["One tool.", "100+ ways to", "build better."];

// Scroll window (as a fraction of viewport height the block has travelled)
// over which the three lines fill with pink, one after another.
const START_AT = 0.3;
const FINISH_AT = 0.8;
const MIN = -20; // gradient stop (%) when a line is empty
const SMOOTHING = 0.05; // per-frame lerp factor
const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/** "One tool. 100+ ways to build better." — grey text that fills pink on scroll. */
export function FillHeading() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current!;
    const lines = Array.from(container.querySelectorAll<HTMLElement>(".sp-fill__line"));
    const current = [MIN, MIN, MIN];
    let raf = 0;
    let running = false;

    const frame = () => {
      const vh = window.innerHeight;
      const raw = (vh - container.getBoundingClientRect().top) / vh;
      const progress = clamp01((raw - START_AT) / (FINISH_AT - START_AT));
      let settled = true;
      lines.forEach((line, i) => {
        const p = clamp01((progress - i / 3) / (1 / 3));
        const target = MIN + p * (100 - MIN);
        current[i] += (target - current[i]) * SMOOTHING;
        if (Math.abs(target - current[i]) > 0.05) settled = false;
        line.style.setProperty("--pink-loc", `${current[i]}%`);
        line.style.setProperty("--grey-loc", `${current[i] + 20}%`);
      });
      // Sleep once the easing has caught up; scroll wakes it again.
      if (settled) running = false;
      else raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <div className="sp-fill" ref={ref}>
      <RevealHeading as="h1" className="sp-fill__h1">
        {LINES.map((line, i) => (
          <div key={line}>
            <span className={`sp-fill__line sp-fill__line--${i + 1}`} data-line>
              {line}
            </span>
          </div>
        ))}
      </RevealHeading>
    </div>
  );
}
