"use client";

import { useEffect, useRef, useState } from "react";

const STYLES = ["Default", "Solid", "Outline", "Shadow", "Arrow", "Line"] as const;
const STEP_MS = 2200;

/**
 * Coded stand-in for the looping product video in the hero: a mock
 * Squarespace site with the Spark panel, where a cursor cycles through
 * button styles and the page updates live. Everything is sized in container
 * query units so it scales with the frame.
 */
export function HeroDemo() {
  const [index, setIndex] = useState(0);
  const [clicking, setClicking] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current!;
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      setClicking(true);
      setTimeout(() => {
        setIndex((i) => (i + 1) % STYLES.length);
        setClicking(false);
      }, 260);
    };
    const sync = () => {
      clearInterval(timer);
      if (visible && !document.hidden) timer = setInterval(tick, STEP_MS);
    };
    // Only animate while the demo is on screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const style = STYLES[index].toLowerCase();

  return (
    <div className="sp-demo" ref={frame} data-style={style} aria-hidden="true">
      <div className="sp-demo__site">
        <div className="sp-demo__nav">
          <span className="sp-demo__links">
            <i>Services</i>
            <i>Team</i>
            <i>Shop</i>
          </span>
          <b>Salon Emmeline</b>
          <span className="sp-demo__btn sp-demo__btn--sm">Book appointment</span>
        </div>
        <div className="sp-demo__body">
          <div className="sp-demo__copy">
            <p className="sp-demo__title">
              Welcome to
              <em>Salon Emmeline</em>
            </p>
            <span className="sp-demo__btn">Our services</span>
          </div>
          <div className="sp-demo__photo" />
        </div>
        <div className="sp-demo__foot">
          <span>
            123 DEMO ST
            <br />
            NEW YORK, NY 12345
          </span>
          <span>
            (555) 555-5555
            <br />
            EMAIL@EXAMPLE.COM
          </span>
        </div>
      </div>

      <div className="sp-demo__panel">
        <div className="sp-demo__panel-top">
          <span>‹ CATEGORIES</span>
          <span className="sp-demo__dot" />
        </div>
        <div className="sp-demo__panel-head">
          <strong>Buttons</strong>
          <span className="sp-demo__toggle">
            <i className="is-on">ALL</i>
            <i>SINGLE</i>
          </span>
        </div>
        <div className="sp-demo__panel-row">Button styles</div>
        <ul>
          {STYLES.map((s, i) => (
            <li key={s} className={i === index ? "is-active" : ""}>
              {s}
              <span>✓</span>
            </li>
          ))}
        </ul>
        <div className="sp-demo__panel-foot">
          <span>{index + 1} changes</span>
          <i>DISCARD</i>
          <b>PUBLISH</b>
        </div>
        <span
          className={`sp-demo__cursor${clicking ? " is-clicking" : ""}`}
          style={{ ["--row" as string]: (index + 1) % STYLES.length }}
        />
      </div>
    </div>
  );
}
