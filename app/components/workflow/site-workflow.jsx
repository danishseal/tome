"use client";
/**
 * Workflows panel demo: a prompt is sent, then the camera tours the graph
 * as each row of nodes is built.
 */
import { cubicBezier, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePreviewVisible } from "@/app/components/lib/preview-visible";
import { usePrefersReducedMotion } from "@/app/components/lib/media";
import { useNearScroller } from "@/app/components/lib/near-scroller";
import { WORKFLOW_NODES, WorkflowBoard } from "@/app/components/workflow/board";
import { boundsOf } from "@/app/components/graph/canvas";
import { cn } from "@/app/components/lib/cn";
import { RotateCcw } from "lucide-react";
import { SiteComposer } from "@/app/components/ui/composer";
import { Microphone, Send } from "@/app/components/icons";

let g =
    "If the Associated Press tweets positively about Anthropic, capitalize on it. If not, short it. If CNN tweets something opposite, then sell the position. Make sure that we take profit and set a stop loss.",
  y = g.split(" "),
  x = cubicBezier(0.65, 0, 0.35, 1),
  v = [
    [2800, "prompt"],
    [3100, "press"],
    [3800, "chat-exit"],
    [5300, "build"],
    [8100, "first-row"],
    [9500, "second-signal"],
    [11800, "second-row"],
    [12950, "close"],
  ],
  b = [
    [2800, "prompt"],
    [3100, "press"],
    [3800, "chat-exit"],
    [5300, "build"],
    [11300, "first-row"],
    [12700, "second-signal"],
    [19200, "second-row"],
    [20350, "close"],
  ];
export function SiteWorkflow() {
  let e = useRef(null),
    i = usePreviewVisible(e),
    C = usePrefersReducedMotion(),
    [w, L] = useState(false);
  useEffect(() => {
    let e = window.matchMedia("(max-width: 767px)"),
      t = () => L(e.matches);
    t();
    e.addEventListener("change", t);
    return () => e.removeEventListener("change", t);
  }, []);
  let [j, A] = useState(false);
  useEffect(() => {
    i && A(true);
  }, [i]);
  let k = useNearScroller(e) || j,
    [O, S] = useState(null),
    M = useMemo(() => <WorkflowBoard ref={S} />, []),
    E = useRef(0),
    N = useRef("prompt"),
    [T, P] = useState("prompt"),
    _ = C ? "second-row" : T,
    [I, R] = useState(0),
    [D, B] = useState(false),
    z = useRef(0),
    F = [
      "chat-exit",
      "build",
      "first-row",
      "second-signal",
      "second-row",
    ].includes(_),
    H = ["second-signal", "second-row", "close"].includes(_),
    $ = ["second-row", "close"].includes(_),
    V = "prompt" === _ || "press" === _,
    W = "close" === _ ? "second-row" : _;
  useEffect(() => {
    if (!i || C) return;
    let t = 0,
      r = performance.now(),
      n = () => {
        let a = performance.now(),
          i = Math.min(a - r, 100);
        if (
          ((E.current += i),
          (r = a),
          "build" === N.current && E.current >= 5300)
        ) {
          let t = e.current?.querySelector(
              '[data-graph-node][data-id^="signal:xql:"][data-node-in-view]',
            ),
            r = t
              ?.getAnimations({
                subtree: true,
              })
              .filter(
                (e) =>
                  e instanceof CSSAnimation &&
                  e.animationName.includes("opening"),
              );
          z.current =
            t &&
            (C || (r?.length && r.every((e) => "finished" === e.playState)))
              ? z.current + i
              : 0;
          z.current < 200 ? (E.current = 5299) : B(true);
        }
        E.current >= (w ? 20350 : 12950) && (E.current = 0);
        let o = (w ? b : v).find(([e]) => E.current < e)?.[1] ?? "prompt";
        o !== N.current &&
          ("prompt" === o && ((z.current = 0), B(false)),
          "close" === o && R((e) => e + 1),
          (N.current = o),
          P(o));
        t = requestAnimationFrame(n);
      };
    t = requestAnimationFrame(n);
    return () => cancelAnimationFrame(t);
  }, [i, C, w]);
  useEffect(() => {
    if (!O || !i) return;
    let e = WORKFLOW_NODES,
      t = e.filter(
        (e) =>
          e.id.startsWith("signal:xql:") ||
          [
            "trigger:POSITIVE",
            "trigger:NEGATIVE",
            "act:BUY_YES",
            "act:SHORT",
          ].includes(e.id),
      ),
      r = e.filter((e) =>
        [
          "signal:position:NEWS_EXIT",
          "signal:position:PRICE_EXIT",
          "trigger:NEWS_EXIT",
          "trigger:PRICE_EXIT",
          "act:OUT",
        ].includes(e.id),
      ),
      n = C
        ? e
        : "first-row" === W
          ? t
          : "second-row" === W
            ? r
            : "second-signal" === W
              ? r.filter((e) => "signal:position:NEWS_EXIT" === e.id)
              : "press" === W || "build" === W
                ? t.filter((e) => e.id.startsWith("signal:xql:"))
                : [];
    if (!n.length) return;
    let a = boundsOf(n),
      { width, height } = O.size(),
      s = O.viewport(),
      c = Math.min(
        1.05,
        (width - (w ? 24 : 64)) / a.w,
        (height - (w ? 44 : 64)) / a.h,
      ),
      f = {
        x: width / 2 - (a.x + a.w / 2) * c,
        y: height / 2 - (a.y + a.h / 2) * c,
        zoom: c,
      },
      p = (
        w
          ? "first-row" === W
            ? [
                "trigger:POSITIVE",
                "act:BUY_YES",
                "trigger:NEGATIVE",
                "act:SHORT",
              ]
            : "second-row" === W
              ? [
                  "signal:position:PRICE_EXIT",
                  "trigger:PRICE_EXIT",
                  "trigger:NEWS_EXIT",
                  "act:OUT",
                ]
              : []
          : []
      ).flatMap((t) => {
        let r = e.find((e) => e.id === t);
        return r ? [r] : [];
      }),
      h = p.length
        ? Math.min(
            1.05,
            ...p.map((e) => Math.min((width - 24) / e.w, (height - 44) / e.h)),
          )
        : c,
      m = p.map((e) => ({
        x: width / 2 - (e.x + e.w / 2) * h,
        y: height / 2 - (e.y + e.h / 2) * h,
        zoom: h,
      })),
      g =
        C || "press" === W || "build" === W
          ? 0
          : m.length
            ? 1400 * m.length
            : "first-row" === W
              ? 2050
              : "second-signal" === W
                ? 1100
                : 1850;
    if (!g) return void O.setViewport(f);
    let y = 0,
      v = performance.now(),
      b = [s, ...(m.length ? m : [f])],
      L = () => {
        let e = Math.max(0, Math.min(1, (performance.now() - v) / g)),
          t = Math.min(b.length - 2, Math.floor(e * (b.length - 1))),
          r = b[t],
          n = b[t + 1],
          a = x(Math.min(1, e * (b.length - 1) - t));
        O.setViewport({
          x: r.x + (n.x - r.x) * a,
          y: r.y + (n.y - r.y) * a,
          zoom: r.zoom + (n.zoom - r.zoom) * a,
        });
        e < 1 && (y = requestAnimationFrame(L));
      };
    y = requestAnimationFrame(L);
    return () => cancelAnimationFrame(y);
  }, [O, W, i, C, w]);
  useEffect(() => {
    "press" === _ &&
      (e.current
        ?.querySelectorAll("[data-node-in-view]")
        .forEach((e) => e.removeAttribute("data-node-in-view")),
      e.current
        ?.querySelectorAll("[data-target-in-view]")
        .forEach((e) => e.removeAttribute("data-target-in-view")));
  }, [_]);
  useEffect(() => {
    if (!F || !O || !e.current) return;
    if (C) {
      let t = e.current.querySelectorAll(
          "[data-graph-node]:not([data-node-in-view])",
        ),
        r = e.current.querySelectorAll(
          "[data-graph-edge]:not([data-target-in-view])",
        );
      t.forEach((e) => {
        e.setAttribute("data-node-in-view", "");
      });
      r.forEach((e) => {
        e.setAttribute("data-target-in-view", "");
      });
      return () => {
        t.forEach((e) => e.removeAttribute("data-node-in-view"));
        r.forEach((e) => e.removeAttribute("data-target-in-view"));
      };
    }
    let t = new IntersectionObserver(
      (r) => {
        for (let n of r) {
          if (!n.isIntersecting || n.intersectionRatio < 0.6) continue;
          let r = n.target,
            a = r.dataset.id ?? "",
            i = Array.from(
              e.current?.querySelectorAll("[data-graph-edge]") ?? [],
            ).filter((e) => e.dataset.target === a),
            o = 180 * ("act:SHORT" === a);
          for (let e of i)
            (e.style.setProperty("--edge-delay", `${o}ms`),
              e.setAttribute("data-target-in-view", ""));
          r.style.setProperty(
            "--entrance-delay",
            i.length ? `${260 + o}ms` : "0ms",
          );
          r.setAttribute("data-node-in-view", "");
          t.unobserve(n.target);
        }
      },
      {
        root: e.current,
        rootMargin: "-12px",
        threshold: 0.6,
      },
    );
    e.current.querySelectorAll("[data-graph-node]").forEach((e) => {
      let r = e.dataset.id ?? "",
        n =
          r.startsWith("signal:xql:") ||
          [
            "trigger:POSITIVE",
            "trigger:NEGATIVE",
            "act:BUY_YES",
            "act:SHORT",
          ].includes(r);
      ("build" === _
        ? r.startsWith("signal:xql:")
        : "first-row" === _
          ? n
          : "second-signal" === _
            ? "signal:position:NEWS_EXIT" === r
            : "second-row" === _) &&
        !e.hasAttribute("data-node-in-view") &&
        t.observe(e);
    });
    return () => t.disconnect();
  }, [F, O, _, C]);
  return (
    <div
      ref={e}
      data-workflow-scene={_}
      className="relative h-full min-h-0 overflow-hidden"
    >
      <motion.div
        className={cn(
          "absolute inset-0 z-elevated",
          "site-workflow__graph",
          (F || "close" === _) && "site-workflow__building",
          (D || C) &&
            ["first-row", "second-signal", "second-row", "close"].includes(_) &&
            "site-workflow__firstReady",
          H && "site-workflow__lowerReady",
          $ && "site-workflow__exitReady",
          !i && "site-workflow__paused",
        )}
        initial={false}
        animate={{
          clipPath: F ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)",
        }}
        transition={{
          duration: C ? 0 : F ? 0.85 : 1.15,
          ease: F ? [0.65, 0, 0.35, 1] : [0.22, 1, 0.36, 1],
        }}
        inert={!F}
        aria-hidden={!F}
      >
        {k ? M : null}
        {!C && (
          <motion.button
            type="button"
            className="absolute right-3 bottom-3 z-elevated flex items-center gap-1.5 rounded-md border-[2.5px] border-border-secondary bg-surface-background px-2.5 py-1.5 text-xs text-text-secondary shadow-sm"
            initial={false}
            animate={{
              y: 72 * !!["prompt", "press", "chat-exit"].includes(_),
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => {
              B(false);
              z.current = 0;
              E.current = 0;
              N.current = "prompt";
              P("prompt");
              R((e) => e + 1);
            }}
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Replay
          </motion.button>
        )}
      </motion.div>
      <motion.div
        className="absolute inset-0 flex flex-col justify-center overflow-y-auto bg-surface-background p-4 md:p-6"
        initial={false}
        style={{
          pointerEvents: V ? "auto" : "none",
        }}
        inert={!V}
        aria-hidden={!V}
      >
        <div key={I} className="mx-auto w-full max-w-[540px]">
          <SiteComposer>
            <SiteComposer.Row>
              <SiteComposer.Input className="pl-0">
                <p className="px-3 pt-3 pb-1 text-[13px] leading-[1.6] text-text-primary md:text-base">
                  <span className="sr-only">{g}</span>
                  <span
                    aria-hidden="true"
                    className="flex flex-wrap gap-x-[0.28em]"
                    style={{
                      visibility: "close" === _ && i ? "hidden" : "visible",
                    }}
                  >
                    {y.map((e, r) => (
                      <span
                        key={`${I}-${r}`}
                        className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em]"
                      >
                        <motion.span
                          initial={
                            !C && {
                              y: "110%",
                              opacity: 0,
                            }
                          }
                          animate={
                            C || (j && (!i || "close" !== _))
                              ? {
                                  y: 0,
                                  opacity: 1,
                                }
                              : {
                                  y: "110%",
                                  opacity: 0,
                                }
                          }
                          transition={{
                            duration: 0.65,
                            delay: C ? 0 : 0.2 + 0.035 * r,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {e}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                </p>
              </SiteComposer.Input>
              <SiteComposer.Trailing>
                <SiteComposer.IconButton
                  size="md"
                  tone="secondary"
                  aria-label="Microphone"
                  disabled={true}
                >
                  <Microphone className="size-5" />
                </SiteComposer.IconButton>
                <motion.div
                  initial={
                    !C && {
                      scale: 0,
                    }
                  }
                  animate={{
                    scale: j
                      ? C || "press" !== _
                        ? 1
                        : [1, 0.91, 1.02, 1]
                      : 0,
                  }}
                  transition={{
                    duration: "press" === _ ? 0.28 : 0.4,
                    delay: 0,
                    times: "press" === _ ? [0, 0.3, 0.75, 1] : undefined,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SiteComposer.IconButton
                    size="md"
                    tone="primary"
                    aria-label="View Anthropic workflow"
                    onClick={() => {
                      E.current = 2800;
                    }}
                  >
                    <Send className="size-5" aria-hidden="true" />
                  </SiteComposer.IconButton>
                </motion.div>
              </SiteComposer.Trailing>
            </SiteComposer.Row>
          </SiteComposer>
        </div>
      </motion.div>
    </div>
  );
}
