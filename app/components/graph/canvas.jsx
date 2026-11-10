"use client";
/**
 * Pannable, zoomable board that positions graph nodes.
 */
import { ArrowDoorOut, Infinite } from "@/app/components/icons";
import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { cn } from "@/app/components/lib/cn";

function boundsOf(e) {
  let t = Math.min(...e.map((e) => e.x)),
    r = Math.min(...e.map((e) => e.y));
  return {
    x: t,
    y: r,
    w: Math.max(...e.map((e) => e.x + e.w)) - t,
    h: Math.max(...e.map((e) => e.y + e.h)) - r,
  };
}
function fitViewport(e, t, r, { padding, minZoom, maxZoom }) {
  let o = Math.min(
    Math.max(
      Math.min(t / (e.w * (1 + padding)), r / (e.h * (1 + padding))),
      minZoom,
    ),
    maxZoom,
  );
  return {
    x: t / 2 - (e.x + e.w / 2) * o,
    y: r / 2 - (e.y + e.h / 2) * o,
    zoom: o,
  };
}
let easeCubicInOut = (e) =>
    ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2,
  c = Math.SQRT2;
function zoomPath(e, t, r, n) {
  let a,
    i = Math.max(r, n),
    o = (e) => [(r / 2 - e.x) / e.zoom, (n / 2 - e.y) / e.zoom, i / e.zoom],
    [l, s, u] = o(e),
    [d, f, p] = o(t),
    h = d - l,
    m = f - s,
    g = h * h + m * m;
  if (g < 1e-12) {
    let e = Math.log(p / u) / c;
    a = (t) => [l + t * h, s + t * m, u * Math.exp(c * t * e)];
  } else {
    let e = Math.sqrt(g),
      t = (p * p - u * u + 4 * g) / (2 * u * 2 * e),
      r = (p * p - u * u - 4 * g) / (2 * p * 2 * e),
      n = Math.log(Math.sqrt(t * t + 1) - t),
      i = (Math.log(Math.sqrt(r * r + 1) - r) - n) / c;
    a = (t) => {
      let r =
        (u / (2 * e)) *
        (Math.cosh(n) * Math.tanh(c * t * i + n) - Math.sinh(n));
      return [
        l + r * h,
        s + r * m,
        (u * Math.cosh(n)) / Math.cosh(c * t * i + n),
      ];
    };
  }
  return (e) => {
    if (e >= 1) return t;
    let [o, l, s] = a(e),
      c = i / s;
    return {
      x: r / 2 - o * c,
      y: n / 2 - l * c,
      zoom: c,
    };
  };
}
export function BoardNode({ id, at, onHover, style, children }) {
  return (
    <div
      data-graph-node=""
      data-id={id}
      className="pointer-events-auto absolute top-0 left-0"
      style={{
        ...style,
        transform: `translate(${at.x}px, ${at.y}px)`,
      }}
      onPointerEnter={onHover && (() => onHover(id))}
      onPointerLeave={onHover && (() => onHover(null))}
    >
      {children}
    </div>
  );
}
export function GraphCanvas({
  ref,
  board,
  defaultViewport,
  pan = "drag",
  minZoom,
  maxZoom,
  onResize,
  className,
  children,
}) {
  let g = useRef(null),
    [y, x] = useState(defaultViewport),
    v = useRef(y),
    b = useRef(0),
    [C, w] = useState({
      width: 0,
      height: 0,
    }),
    L = useRef(C),
    j = useId(),
    A = useRef({
      minZoom,
      maxZoom,
    });
  A.current = {
    minZoom,
    maxZoom,
  };
  let [k] = useState(() => {
    let e = (e) => {
        v.current = e;
        x(e);
      },
      t = (e) => Math.min(Math.max(e, A.current.minZoom), A.current.maxZoom),
      r = (t, r = 0) => {
        if ((cancelAnimationFrame(b.current), r <= 0)) return e(t);
        let n = zoomPath(v.current, t, L.current.width, L.current.height),
          a = performance.now(),
          i = (t) => {
            let o = Math.min((t - a) / r, 1);
            e(n(easeCubicInOut(o)));
            o < 1 && (b.current = requestAnimationFrame(i));
          };
        b.current = requestAnimationFrame(i);
      };
    return {
      show: e,
      size: () => L.current,
      viewport: () => v.current,
      setViewport: r,
      fit: (e, { padding, maxZoom: n, duration }) =>
        r(
          fitViewport(boundsOf(e), L.current.width, L.current.height, {
            padding,
            minZoom: A.current.minZoom,
            maxZoom: n,
          }),
          duration,
        ),
      zoomBy: (e, n) => {
        let { x: a, y: i, zoom } = v.current,
          l = t(zoom * e),
          s = L.current.width / 2,
          c = L.current.height / 2;
        r(
          {
            x: s - ((s - a) / zoom) * l,
            y: c - ((c - i) / zoom) * l,
            zoom: l,
          },
          n,
        );
      },
      zoomAt: (r, n, a) => {
        cancelAnimationFrame(b.current);
        let { x: i, y: o, zoom } = v.current,
          s = t(zoom * a);
        e({
          x: r - ((r - i) / zoom) * s,
          y: n - ((n - o) / zoom) * s,
          zoom: s,
        });
      },
    };
  });
  useImperativeHandle(ref, () => k, [k]);
  let { show } = k,
    S = useRef(onResize);
  S.current = onResize;
  useEffect(() => {
    let e = g.current;
    if (!e) return;
    let t = () => {
      let t = {
        width: e.clientWidth,
        height: e.clientHeight,
      };
      L.current = t;
      w(t);
      S.current?.(t);
    };
    t();
    let r = new ResizeObserver(t);
    r.observe(e);
    return () => {
      r.disconnect();
      cancelAnimationFrame(b.current);
    };
  }, []);
  useEffect(() => {
    let e = g.current;
    if (!e) return;
    let t = (t) => {
      if (!t.ctrlKey) return;
      t.preventDefault();
      let r = 1 === t.deltaMode ? 0.05 : t.deltaMode ? 1 : 0.002,
        n = e.getBoundingClientRect();
      k.zoomAt(
        t.clientX - n.left,
        t.clientY - n.top,
        2 ** (-t.deltaY * r * 10),
      );
    };
    e.addEventListener("wheel", t, {
      passive: false,
    });
    return () => e.removeEventListener("wheel", t);
  }, [k]);
  let M = useRef(null),
    E = useRef(new Map()),
    N = useRef(null),
    T = (e) => {
      let [t, r] = [...E.current.values()],
        n = e.getBoundingClientRect();
      return {
        gap: Math.hypot(r.x - t.x, r.y - t.y),
        x: (t.x + r.x) / 2 - n.left,
        y: (t.y + r.y) / 2 - n.top,
      };
    },
    P = (e) => {
      E.current.delete(e.pointerId);
      N.current = E.current.size < 2 ? null : T(e.currentTarget);
      M.current?.id === e.pointerId && (M.current = null);
    },
    _ = 16 * y.zoom;
  return (
    <div
      ref={g}
      className={cn(
        "relative min-h-0 touch-pan-y overflow-hidden select-none",
        className,
      )}
      onPointerDown={(e) => {
        if (
          ("sideways" !== pan || "touch" === e.pointerType) &&
          !(0 !== e.button || e.target.closest("a, button, input"))
        ) {
          if (
            (cancelAnimationFrame(b.current),
            "drag" === pan &&
              "touch" === e.pointerType &&
              (E.current.set(e.pointerId, {
                x: e.clientX,
                y: e.clientY,
              }),
              E.current.size >= 2))
          ) {
            M.current = null;
            N.current = T(e.currentTarget);
            return;
          }
          M.current = {
            id: e.pointerId,
            fromX: e.clientX,
            fromY: e.clientY,
            at: v.current,
            moved: false,
          };
        }
      }}
      onPointerMove={(e) => {
        let r = N.current;
        if (r && E.current.has(e.pointerId)) {
          E.current.set(e.pointerId, {
            x: e.clientX,
            y: e.clientY,
          });
          let t = T(e.currentTarget);
          N.current = t;
          k.zoomAt(r.x, r.y, t.gap / Math.max(r.gap, 1));
          let n = v.current;
          show({
            x: n.x + t.x - r.x,
            y: n.y + t.y - r.y,
            zoom: n.zoom,
          });
          return;
        }
        let a = M.current;
        if (a?.id !== e.pointerId) return;
        if ("mouse" === e.pointerType && 0 === e.buttons) {
          M.current = null;
          return;
        }
        let i = e.clientX - a.fromX,
          l =
            "sideways" === pan || "touch" === e.pointerType
              ? 0
              : e.clientY - a.fromY;
        if (!a.moved && 2 > Math.hypot(i, l)) return;
        a.moved || e.currentTarget.setPointerCapture(e.pointerId);
        a.moved = true;
        let s = a.at.x + i;
        if ("sideways" === pan) {
          let e = boundsOf(board),
            { zoom } = a.at,
            n = L.current.width - (e.x + e.w) * zoom - 24;
          s = Math.min(Math.max(24 - e.x * zoom, a.at.x), Math.max(n, s));
        }
        show({
          x: s,
          y: a.at.y + l,
          zoom: a.at.zoom,
        });
      }}
      onPointerUp={P}
      onPointerCancel={P}
    >
      {C.width > 0 ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <pattern
            id={j}
            x={y.x % _}
            y={y.y % _}
            width={_}
            height={_}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(-${(1.6 * y.zoom) / 2},-${(1.6 * y.zoom) / 2})`}
          >
            <circle
              cx={(1.6 * y.zoom) / 2}
              cy={(1.6 * y.zoom) / 2}
              r={(1.6 * y.zoom) / 2}
              fill="var(--color-border-emphasis)"
            />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#${j})`} />
        </svg>
      ) : null}
      <div
        className="pointer-events-none absolute top-0 left-0 origin-top-left"
        style={{
          transform: `translate(${y.x}px, ${y.y}px) scale(${y.zoom})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
export { boundsOf, easeCubicInOut, fitViewport, zoomPath };
