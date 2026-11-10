"use client";
/**
 * Quick trade panel: hosts the demo scene in an isolated frame so its fixed
 * 420px layout can be scaled down on narrow screens.
 */
import { useEffect, useRef, useState } from "react";
import { useNearScroller } from "@/app/components/lib/near-scroller";
import { watchPlayback } from "@/app/components/lib/preview-visible";

export function SiteQuickTrade() {
  let e = useRef(null),
    i = useNearScroller(e),
    o = useRef(null),
    [l, s] = useState(0),
    [c, u] = useState(null);
  useEffect(() => {
    let t = e.current;
    if (!t) return;
    let r = new ResizeObserver(() =>
      u({
        width: t.offsetWidth,
        height: t.offsetHeight,
      }),
    );
    r.observe(t);
    return () => r.disconnect();
  }, []);
  let d = c && c.width < 420 ? c.width / 420 : null;
  useEffect(() => {
    let t = e.current;
    if (!t || !i) return;
    let r = false,
      a = false,
      c = Date.now(),
      u = () =>
        o.current?.contentWindow?.postMessage(
          {
            type: "quick-trade-visibility",
            visible: r,
          },
          location.origin,
        ),
      d = (e) => {
        e.origin === location.origin &&
          e.source === o.current?.contentWindow &&
          e.data?.type === "quick-trade-ready" &&
          ((a = true), u());
      },
      f = watchPlayback(t, (e) => {
        r = e;
        u();
      });
    window.addEventListener("message", d);
    u();
    let p = window.setInterval(() => {
      !a &&
        (o.current?.contentWindow?.postMessage(
          {
            type: "quick-trade-ping",
          },
          location.origin,
        ),
        u(),
        Date.now() - c > 15e3 &&
          r &&
          l < 2 &&
          ((c = Date.now()), s((e) => e + 1)));
    }, 1e3);
    return () => {
      window.clearInterval(p);
      f();
      window.removeEventListener("message", d);
    };
  }, [l, i]);
  return (
    <div ref={e} className="absolute inset-0 h-full w-full">
      {i && (
        <iframe
          key={l}
          ref={o}
          src="/site/quick-trade-demo"
          loading="eager"
          title="Quick Trade"
          aria-hidden="true"
          tabIndex={-1}
          className="h-full w-full origin-top-left border-0"
          style={
            c && d
              ? {
                  width: 420,
                  height: c.height / d,
                  scale: String(d),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
