"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Jack & Jill landing page, embedded below Sparkplugin. Its own navbar is
 * hidden (Sparkplugin's header is the page nav) and the frame grows to the
 * full height of its document so the whole page scrolls as one.
 */
const HIDE_NAV = `
  body > header, [data-site-chrome] { display: none !important; }
  html, body { overscroll-behavior: auto !important; }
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
        // The mission section and footer close the page; the Weft sections
        // render after this frame in their place.
        const heading = [...doc.querySelectorAll("h1,h2,h3")].find((h) =>
          h.textContent?.includes("Making the job market"),
        );
        const mission = heading?.closest("section") as HTMLElement | null;
        if (mission) mission.style.display = "none";
        const footer = doc.querySelector("body footer") as HTMLElement | null;
        if (footer) footer.style.display = "none";
      };
      const measure = () => {
        prune();
        setHeight(doc.documentElement.scrollHeight);
      };
      measure();

      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(doc.body);
      // The cookie dialog mounts after load, so watch for it.
      mutations?.disconnect();
      mutations = new MutationObserver(prune);
      mutations.observe(doc.body, { childList: true, subtree: true });
    };

    if (frame.contentDocument?.readyState === "complete" && frame.contentWindow?.location.pathname.startsWith("/mirror")) attach();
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
      style={{ height }}
      className="block w-full border-0"
    />
  );
}
