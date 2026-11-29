"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Jack & Jill landing page, embedded below Sparkplugin. Its own navbar is
 * hidden (Sparkplugin's header is the page nav) and the frame grows to the
 * full height of its document so the whole page scrolls as one.
 */
const HIDE_NAV = `
  body > header, [data-site-chrome] { display: none !important; }
  html, body { overflow: hidden !important; }
`;

export function MirrorFrame() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1200);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;
    let mutations: MutationObserver | undefined;

    const attach = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      if (!doc.getElementById("tome-embed")) {
        const style = doc.createElement("style");
        style.id = "tome-embed";
        style.textContent = HIDE_NAV;
        doc.head.appendChild(style);
      }
      // Drop sections that don't belong on this page.
      const prune = () => {
        doc.querySelectorAll<HTMLElement>('[role="dialog"]').forEach((d) => {
          if (d.textContent?.includes("We use cookies")) d.style.display = "none";
        });
        doc.querySelectorAll("h2").forEach((h) => {
          if (h.textContent?.includes("Success stories")) {
            const section = h.closest("section") as HTMLElement | null;
            if (section) section.style.display = "none";
          }
        });
      };
      const measure = () => {
        prune();
        setHeight(doc.documentElement.scrollHeight);
      };
      measure();

      // The frame can't scroll, so hand vertical scrolling to the main page.
      if (!(doc as Document & { __tomiScroll?: boolean }).__tomiScroll) {
        (doc as Document & { __tomiScroll?: boolean }).__tomiScroll = true;
        doc.addEventListener(
          "wheel",
          (e) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            e.preventDefault();
            const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
            window.scrollBy(0, e.deltaY * unit);
          },
          { passive: false },
        );
        let lastY: number | null = null;
        doc.addEventListener("touchstart", (e) => { lastY = e.touches[0].clientY; }, { passive: true });
        doc.addEventListener(
          "touchmove",
          (e) => {
            if (lastY === null) return;
            const y = e.touches[0].clientY;
            window.scrollBy(0, lastY - y);
            lastY = y;
          },
          { passive: true },
        );
        doc.addEventListener("touchend", () => { lastY = null; }, { passive: true });
      }
      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(doc.body);
      // The cookie dialog mounts after load, so watch for it.
      mutations?.disconnect();
      mutations = new MutationObserver(prune);
      mutations.observe(doc.body, { childList: true, subtree: true });
    };

    attach();
    frame.addEventListener("load", attach);
    return () => {
      frame.removeEventListener("load", attach);
      observer?.disconnect();
      mutations?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={ref}
      title="Jack & Jill"
      src="/mirror/index.html"
      scrolling="no"
      style={{ height }}
      className="block w-full border-0"
    />
  );
}
