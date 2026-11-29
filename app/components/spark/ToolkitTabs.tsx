"use client";

import { useEffect, useState, type ReactNode } from "react";
import { toolkitTabs } from "./home-content";

const ROTATE_MS = 5000;

const icons: Record<string, ReactNode> = {
  content: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="8" x2="21" y2="8" />
      <line x1="8" y1="8" x2="8" y2="21" />
    </svg>
  ),
  motion: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 3.5v4M3.5 5.5h4 M20.5 11v4M18.5 13h4 M14 18v3M12.5 19.5h3" />
      <g transform="rotate(45 12 12)">
        <rect x="9.5" y="2.5" width="5" height="19" rx="1.5" />
        <line x1="9.5" y1="8" x2="14.5" y2="8" />
      </g>
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  marketing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 9L21 3v18L9 17v3H6v-4L3 15z" />
      <path d="M9 7v10" />
    </svg>
  ),
};

/** Accordion on the left, cross-fading image on the right; auto-advances every 5s. */
export function ToolkitTabs() {
  const [active, setActive] = useState(0);
  // Bumping this restarts the auto-rotate timer after a manual click.
  const [restart, setRestart] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % toolkitTabs.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [restart]);

  return (
    <div className="sp-acc">
      <div className="sp-acc__list">
        {toolkitTabs.map((tab, i) => (
          <div key={tab.title} className={`sp-acc__item${i === active ? " is-active" : ""}`}>
            <button
              type="button"
              className="sp-acc__head"
              aria-expanded={i === active}
              onClick={() => {
                setActive(i);
                setRestart((n) => n + 1);
              }}
            >
              <span className="sp-acc__icon">{icons[tab.icon]}</span>
              <h3 className="sp-acc__title">{tab.title}</h3>
            </button>
            <div className="sp-acc__content">
              <div className="sp-acc__inner">
                <p>{tab.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="sp-acc__images">
        {toolkitTabs.map((tab, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={tab.image}
            className={`sp-acc__img${i === active ? " is-active" : ""}`}
            src={tab.image}
            alt={`${tab.title} feature`}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
