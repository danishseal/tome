"use client";
/**
 * Logo mark whose blocks rise and settle while work is in progress.
 */
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";

let r = 1.44,
  n = [
    {
      id: "back",
      fill: "var(--color-logo-back)",
      x: 21.56736,
      y: 24.9664,
      height: 14.99072,
      level: 3,
    },
    {
      id: "left",
      fill: "var(--color-logo-left)",
      x: 13.928320000000001,
      y: 29.40944,
      height: 10.2744,
      level: 2,
    },
    {
      id: "right",
      fill: "var(--color-logo-right)",
      x: 30.074080000000002,
      y: 29.40944,
      height: 4.916,
      level: 0,
    },
    {
      id: "front",
      fill: "var(--color-logo-front)",
      x: 22.00128,
      y: 34.025279999999995,
      height: 7.90624,
      level: 1,
    },
  ],
  i = n.map((e) => e.height),
  s = (Math.max(...i) - Math.min(...i)) / 3,
  a = (e, t) => `${e.toFixed(3)} ${t.toFixed(3)}`,
  o = (e) => {
    let t = e.length,
      r = "";
    for (let n = 0; n < t; n++) {
      let [i, s] = e[(n - 1 + t) % t],
        [o, l, u] = e[n],
        [c, d] = e[(n + 1) % t],
        f = Math.hypot(i - o, s - l),
        p = Math.hypot(c - o, d - l),
        h = Math.min(u, f / 2, p / 2),
        m = 0 === f ? 0 : h / f,
        g = 0 === p ? 0 : h / p,
        y = o + (i - o) * m,
        v = l + (s - l) * m,
        b = o + (c - o) * g,
        x = l + (d - l) * g;
      r += `${n ? "L" : "M"}${a(y, v)}Q${a(o, l)} ${a(b, x)}`;
    }
    return `${r}Z`;
  },
  l = ({ x, y: t }, r) => {
    let n = t - r;
    return o([
      [x - 7.92224, n, 0.6607999999999999],
      [x, n - 4.52416, 2.0832],
      [x + 7.92224, n, 0.6607999999999999],
      [x + 7.92224, t, 0.6607999999999999],
      [x, t + 4.52416, 2.0832],
      [x - 7.92224, t, 0.6607999999999999],
    ]);
  },
  u = ({ x, y: t }, r) => {
    let n = t - r + 0.6636799999999999;
    return o([
      [x - 6.20592, n, 0.7568000000000001],
      [x, n - 3.54688, 0.9104000000000001],
      [x + 6.20592, n, 0.7568000000000001],
      [x, n + 3.54688, 0.9104000000000001],
    ]);
  };
let h = [0.22, 0.9, 0.36, 1],
  m = [0.45, 0, 0.7, 0.55],
  g = [0.25, 1.3, 0.5, 1],
  y = [0.2, 1.15, 0.35, 1],
  v = n.map((e) => e.height),
  b = (e) => {
    let t = false;
    e.finished.then(
      () => {
        t = true;
      },
      () => undefined,
    );
    return {
      stop: () => e.stop(),
      pause: () => {
        t || e.pause();
      },
      play: () => {
        t || e.play();
      },
    };
  };
export const AnimatedLogoMark = ({
  state = "idle",
  speed = 1,
  amplitude = 1,
  tone = "colour",
  outlineWidth = 2 * r,
  paused = false,
  ...S
}) => {
  let C = useReducedMotion() ? "idle" : state,
    E = useRef([]),
    _ = useRef([]),
    T = useRef([]),
    k = useMotionValue(n[0].height),
    R = useMotionValue(n[1].height),
    O = useMotionValue(n[2].height),
    P = useMotionValue(n[3].height),
    M = useMemo(() => [k, R, O, P], [k, R, O, P]);
  useEffect(() => {
    let e = M.map((e, t) =>
      e.on("change", (e) => {
        let r = n[t],
          i = l(r, e);
        E.current[t]?.setAttribute("d", i);
        _.current[t]?.setAttribute("d", i);
        T.current[t]?.setAttribute("d", u(r, e));
      }),
    );
    return () => e.forEach((e) => e());
  }, [M]);
  let I = useRef([]),
    A = useRef(paused);
  A.current = paused;
  useEffect(() => {
    let e = amplitude * s,
      t = M.map((t, r) =>
        ((e, t, r, i, a) => {
          let o = n[r],
            l = o.height,
            u = o.level,
            d = Math.max(0, l - 0.07 * a),
            f = (t, r) => {
              let n = null,
                s = Math.abs(e.get() - t),
                a = animate(e, t, {
                  duration:
                    s < 0.01 ? 0 : Math.min(0.5, Math.max(0.1, s / 46)) / i,
                  ease: y,
                  onComplete: () => {
                    n = b(r());
                  },
                }),
                o = b(a);
              return {
                stop: () => {
                  o.stop();
                  n?.stop();
                },
                pause: () => {
                  o.pause();
                  n?.pause();
                },
                play: () => {
                  o.play();
                  n?.play();
                },
              };
            };
          switch (t) {
            case "idle":
              return b(
                animate(e, l, {
                  type: "spring",
                  stiffness: 220 * i * i,
                  damping: 26 * i,
                }),
              );
            case "intro":
              return f(0.3 * l, () =>
                animate(e, l, {
                  type: "spring",
                  stiffness: 400 * i * i,
                  damping: 22 * i,
                  delay: (0.055 * u) / i,
                }),
              );
            case "thinking":
              return f(l, () =>
                animate(e, [l, l + a, l + a, d, l, l], {
                  duration: 1.75 / i,
                  times: [0, 0.2, 0.42, 0.62, 0.74, 1],
                  ease: [h, "linear", m, g, "linear"],
                  delay: (0.1 * u) / i,
                  repeat: 1 / 0,
                }),
              );
            case "working":
              return f(l, () =>
                animate(e, [l, l + 0.8 * a, l + 0.8 * a, d, l], {
                  duration: (1.05 + 0.17 * u) / i,
                  times: [0, 0.24, 0.42, 0.68, 1],
                  ease: [h, "linear", m, g],
                  repeat: 1 / 0,
                }),
              );
            case "sorting": {
              let t = v[(r + 1) % v.length];
              return f(l, () =>
                animate(e, [l, t, t, l, l], {
                  duration: 2.8 / i,
                  times: [0, 0.18, 0.46, 0.64, 1],
                  ease: [h, "linear", h, "linear"],
                  repeat: 1 / 0,
                }),
              );
            }
            case "success":
              return f(l, () =>
                animate(
                  e,
                  [l, l + s * (1 + 0.22 * u), l + s * (1 + 0.22 * u), d, l],
                  {
                    duration: 1.35 / i,
                    times: [0, 0.18, 0.5, 0.72, 1],
                    ease: [h, "linear", m, y],
                    delay: (0.075 * u) / i,
                  },
                ),
              );
          }
        })(t, C, r, speed, e),
      );
    I.current = t;
    A.current && t.forEach((e) => e.pause());
    return () => t.forEach((e) => e.stop());
  }, [C, speed, amplitude, M]);
  useEffect(() => {
    I.current.forEach((e) => (paused ? e.pause() : e.play()));
  }, [paused]);
  return (
    <svg
      width={44}
      height={44}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
      {...S}
    >
      {n.map((e, r) => (
        <path
          key={`halo-${e.id}`}
          ref={(e) => {
            E.current[r] = e;
          }}
          d={l(e, e.height)}
          fill="var(--color-logo-halo)"
          stroke="var(--color-logo-halo)"
          strokeWidth={outlineWidth}
          strokeLinejoin="round"
        />
      ))}
      {n.map((e, r) => (
        <g key={e.id}>
          <path
            ref={(e) => {
              _.current[r] = e;
            }}
            d={l(e, e.height)}
            fill="var(--color-logo-silhouette)"
          />
          <path
            ref={(e) => {
              T.current[r] = e;
            }}
            d={u(e, e.height)}
            fill={"mono" === tone ? "var(--color-logo-front)" : e.fill}
          />
        </g>
      ))}
    </svg>
  );
};
