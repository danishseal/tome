"use client";
/**
 * Hero demo: a prompt is "sent", research steps tick by, then the El Niño
 * strategy graph is revealed. The graph is interactive: drag the signal
 * sliders to simulate readings and watch triggers and trades respond.
 */
import {
  ChartNoAxesCombined,
  Loader2,
  RotateCcw,
  Scale,
  Workflow,
} from "lucide-react";
import {
  ArrowDoorOut,
  Infinite,
  Microphone,
  Minus,
  Plus,
  RotateLeft,
  Scan,
  Send,
  SignalStream,
} from "@/app/components/icons";
import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { BrandLogo, EquityLogo, ProtocolLogo } from "@/app/components/ui/logos";
import { cn } from "@/app/components/lib/cn";
import { StatusGlyph } from "@/app/components/ui/status-glyph";
import {
  useIsMobile,
  usePrefersReducedMotion,
} from "@/app/components/lib/media";
import {
  ArrowMarker,
  DotMarker,
  EdgeLayer,
  nearOf,
} from "@/app/components/graph/kit";
import { BoardNode, GraphCanvas } from "@/app/components/graph/canvas";
import { CONTROL_RING, NODE_FILL } from "@/app/components/graph/styles";
import { Button } from "@/app/components/ui/button";
import { usePreviewVisible } from "@/app/components/lib/preview-visible";
import { SiteComposer } from "@/app/components/ui/composer";
import { AnimatedLogoMark } from "@/app/components/ui/animated-logo";
import * as Kit from "@/app/components/graph/kit";

let NODES = {
    enso: {
      x: 0,
      y: 579.4,
      w: 320,
      h: 185,
    },
    damage: {
      x: 0,
      y: 911.6,
      w: 320,
      h: 185,
    },
    "buy-no": {
      x: 1152,
      y: 0,
      w: 340,
      h: 303,
    },
    "buy-yes": {
      x: 1152,
      y: 335,
      w: 340,
      h: 303,
    },
    "long-wheat": {
      x: 1152,
      y: 670,
      w: 340,
      h: 279,
    },
    "short-ewz": {
      x: 1152,
      y: 981,
      w: 340,
      h: 279,
    },
    "long-cane": {
      x: 1152,
      y: 1292,
      w: 340,
      h: 248,
    },
    exit: {
      x: 1152,
      y: 1572,
      w: 340,
      h: 104,
    },
    "gate-both": {
      x: 576,
      y: 779,
      w: 320,
      h: 118,
    },
    "gate-no": {
      x: 576,
      y: 372.4,
      w: 320,
      h: 66,
    },
    "gate-yes": {
      x: 576,
      y: 575.7,
      w: 320,
      h: 66,
    },
    "gate-chance-low": {
      x: 576,
      y: 1034.3,
      w: 320,
      h: 66,
    },
    "gate-damage-low": {
      x: 576,
      y: 1237.6,
      w: 320,
      h: 66,
    },
  },
  EDGES = [
    {
      source: "enso",
      target: "gate-no",
      length: 471.3,
      d: "M324 638.7L344 638.7L 356,638.7Q 368,638.7 368,626.7L 368,419.6Q 368,405.6 382,405.6L552 405.6L572 405.6",
    },
    {
      source: "enso",
      target: "gate-yes",
      length: 298.6,
      d: "M324 670L344 670L 386,670Q 400,670 400,656L 400,622.9Q 400,608.9 414,608.9L552 608.9L572 608.9",
    },
    {
      source: "gate-no",
      target: "buy-no",
      length: 492.5,
      d: "M900 405.6L920 405.6L 932,405.6Q 944,405.6 944,393.6L 944,165.3Q 944,151.3 958,151.3L1128 151.3L1148 151.3",
    },
    {
      source: "gate-yes",
      target: "buy-yes",
      length: 360,
      d: "M900 608.9L920 608.9L 962,608.9Q 976,608.9 976,594.9L 976,500.3Q 976,486.3 990,486.3L1128 486.3L1148 486.3",
    },
    {
      source: "enso",
      target: "gate-both",
      length: 345.5,
      d: "M324 701.3L344 701.3L 514,701.3Q 528,701.3 528,715.3L 528,796.6Q 528,808.6 540,808.6L552 808.6L572 808.6",
    },
    {
      source: "enso",
      target: "gate-chance-low",
      length: 572.2,
      d: "M324 732.7L344 732.7L 482,732.7Q 496,732.7 496,746.7L 496,1053.4Q 496,1067.4 510,1067.4L552 1067.4L572 1067.4",
    },
    {
      source: "damage",
      target: "gate-both",
      length: 348.5,
      d: "M324 978.8L344 978.8L 418,978.8Q 432,978.8 432,964.8L 432,881.8Q 432,867.8 446,867.8L552 867.8L572 867.8",
    },
    {
      source: "damage",
      target: "gate-damage-low",
      length: 451.1,
      d: "M324 1057.1L344 1057.1L 450,1057.1Q 464,1057.1 464,1071.1L 464,1256.7Q 464,1270.7 478,1270.7L552 1270.7L572 1270.7",
    },
    {
      source: "gate-both",
      target: "long-wheat",
      length: 248,
      d: "M900 808.6L920 808.6L1024 808.6L1024 808.6L1128 808.6L1148 808.6",
    },
    {
      source: "gate-both",
      target: "short-ewz",
      length: 520.6,
      d: "M900 838.2L920 838.2L 1090,838.2Q 1104,838.2 1104,852.2L 1104,1108.6Q 1104,1120.6 1116,1120.6L1128 1120.6L1148 1120.6",
    },
    {
      source: "gate-both",
      target: "long-cane",
      length: 785.7,
      d: "M900 867.8L920 867.8L 1058,867.8Q 1072,867.8 1072,881.8L 1072,1402Q 1072,1416 1086,1416L1128 1416L1148 1416",
    },
    {
      source: "gate-chance-low",
      target: "exit",
      length: 768,
      d: "M900 1067.4L920 1067.4L 1026,1067.4Q 1040,1067.4 1040,1081.4L 1040,1584Q 1040,1598 1054,1598L1128 1598L1148 1598",
    },
    {
      source: "gate-damage-low",
      target: "exit",
      length: 616.8,
      d: "M900 1270.7L920 1270.7L 994,1270.7Q 1008,1270.7 1008,1284.7L 1008,1636.1Q 1008,1650.1 1022,1650.1L1128 1650.1L1148 1650.1",
    },
  ],
  CHARTS = {
    "buy-no": {
      line: "M28,40.8L31.4,40.3L34.8,35.8L38.2,23.4L41.7,22.3L45.1,21.7L48.5,21.7L51.9,21.7L55.3,13.9L58.7,13.3L62.1,15.6L65.6,16.1L69,26.8L72.4,24.5L75.8,15L79.2,22.9L82.6,15L86,12.2L89.5,9.9L92.9,8.2L96.3,7.1L99.7,6L103.1,14.4L106.5,14.4L110,23.4L113.4,15.6L116.8,13.3L120.2,11.6L123.6,17.8L127,11.1L130.4,32.4L133.9,19.5L137.3,22.9L140.7,25.1L144.1,28.5L147.5,27.3L150.9,29.6L154.3,24L157.8,25.1L161.2,25.1L164.6,24.5L168,24.5L171.4,17.2L174.8,22.3L178.2,20L181.7,20L185.1,26.2L188.5,28.5L191.9,28.5L195.3,30.2L198.7,48.7L202.1,49.3L205.6,49.8L209,56L212.4,49.3L215.8,50.9L219.2,50.9L222.6,47.6L226,47.6L229.5,48.1L232.9,43.1L236.3,49.3L239.7,48.1L243.1,48.1L246.5,48.1L250,48.1L253.4,48.1L256.8,48.1L260.2,48.1L263.6,40.8L267,35.8L270.4,34.7L273.9,44.8L277.3,50.4L280.7,51.5L284.1,52.6L287.5,52.1L290.9,52.1L294.3,52.1L297.8,52.1L301.2,52.1L304.6,48.7L308,48.7",
      y: [
        [39.1, "7"],
        [16.7, "9"],
      ],
      x: [
        [28, "start", "Sep 9"],
        [123.6, "middle", "Sep 11"],
        [286.8, "end", "Sep 16"],
      ],
      change: "-10.22%",
      ranges: ["1D", "1W", "1M", "ALL"],
    },
    "buy-yes": {
      line: "M28,21.2L31.5,21.7L34.9,26.2L38.4,38.6L41.8,39.7L45.3,40.3L48.7,40.3L52.2,40.3L55.7,48.1L59.1,48.7L62.6,46.4L66,45.9L69.5,35.2L72.9,37.5L76.4,47L79.9,38L83.3,40.3L86.8,50.9L90.2,52.1L93.7,53.2L97.1,56L100.6,47.6L104,47.6L107.5,48.1L111,46.4L114.4,48.7L117.9,50.4L121.3,44.2L124.8,47.6L128.2,29.6L131.7,42.5L135.2,38L138.6,37.5L142.1,39.1L145.5,34.7L149,32.4L152.4,39.1L155.9,36.9L159.4,36.9L162.8,37.5L166.3,37.5L169.7,44.8L173.2,39.7L176.6,42L180.1,42L183.6,34.7L187,33.5L190.5,33.5L193.9,31.8L197.4,13.3L200.8,12.7L204.3,12.2L207.8,6L211.2,12.7L214.7,11.1L218.1,11.1L221.6,14.4L225,14.4L228.5,13.9L232,18.9L235.4,12.7L238.9,13.9L242.3,13.9L245.8,13.9L249.2,13.9L252.7,13.9L256.1,13.9L259.6,13.9L263.1,21.2L266.5,26.2L270,27.3L273.4,17.2L276.9,11.6L280.3,10.5L283.8,9.4L287.3,9.9L290.7,9.9L294.2,9.9L297.6,9.9L301.1,9.9L304.5,13.3L308,13.3",
      y: [
        [34.1, "92"],
        [11.6, "94"],
      ],
      x: [
        [28, "start", "Sep 9"],
        [121.3, "middle", "Sep 11"],
        [286.8, "end", "Sep 16"],
      ],
      change: "+0.75%",
      ranges: ["1D", "1W", "1M", "ALL"],
    },
    "long-wheat": {
      line: "M40,22.2L43.3,22.2L46.6,14.4L49.9,22.5L53.2,18.4L56.5,13L59.9,9.7L63.2,9.1L66.5,6L69.8,28L73.1,28.9L76.4,29.1L79.7,38L83,39.5L86.3,38.5L89.6,37.7L92.9,39.5L96.2,38.2L99.6,35.4L102.9,36.3L106.2,40.1L109.5,28.8L112.8,25.2L116.1,31.2L119.4,31.2L122.7,31.2L126,28.2L129.3,27L132.6,29.4L136,23.1L139.3,29.7L142.6,27.9L145.9,46.4L149.2,40.9L152.5,41.6L155.8,53.9L159.1,56L162.4,56L165.7,56L169,56L172.3,56L175.7,56L179,56L182.3,52.2L185.6,52.2L188.9,52.2L192.2,52.2L195.5,52.2L198.8,52.2L202.1,46.7L205.4,46.7L208.7,46.7L212,46.7L215.4,39.8L218.7,39.8L222,39L225.3,39L228.6,39L231.9,39.1L235.2,39.1L238.5,37.4L241.8,41L245.1,44.7L248.4,39L251.8,37.5L255.1,36.3L258.4,34.8L261.7,47.1L265,44.3L268.3,47.5L271.6,47.5L274.9,47.5L278.2,47L281.5,47.9L284.8,46.1L288.1,41.9L291.5,47.9L294.8,50.5L298.1,42.8L301.4,44.5L304.7,43.2L308,43.3",
      y: [
        [54.2, "$7.10"],
        [30.2, "$7.30"],
        [6.9, "$7.50"],
      ],
      x: [
        [40, "start", "Sep 9"],
        [136, "middle", "Sep 11"],
        [286.8, "end", "Sep 16"],
      ],
      change: "-2.39%",
      ranges: ["1D", "1W", "1M", "ALL"],
    },
    "short-ewz": {
      line: "M48,11.1L51.1,10.4L54.3,10.4L57.4,8.6L60.5,7.6L63.7,9.4L66.8,10.2L69.9,21.1L73.1,15.2L76.2,17.7L79.3,29L82.5,26.8L85.6,28.8L88.7,27.5L91.9,28.4L95,21.5L98.1,21L101.3,29L104.4,33.2L107.5,31.1L110.7,33.9L113.8,6L116.9,17.7L120,14.3L123.2,11.5L126.3,14.8L129.4,14.7L132.6,12.5L135.7,15.2L138.8,8.1L142,10.3L145.1,8.7L148.2,8.9L151.4,20.2L154.5,18.9L157.6,33.9L160.8,27.2L163.9,27.8L167,26.1L170.2,26.5L173.3,33.9L176.4,35.1L179.6,31.9L182.7,35L185.8,32L189,35.2L192.1,35.3L195.2,37.6L198.4,37.5L201.5,35.5L204.6,32.5L207.8,37L210.9,36.9L214,37.3L217.2,37.3L220.3,38.1L223.4,40L226.6,38.1L229.7,40L232.8,39L236,43.7L239.1,23L242.2,26.7L245.3,27.7L248.5,31.1L251.6,38L254.7,38.3L257.9,56L261,53.6L264.1,41.9L267.3,37.3L270.4,43.2L273.5,41L276.7,40.4L279.8,36.8L282.9,36.9L286.1,39.1L289.2,43.6L292.3,41.9L295.5,33L298.6,44.9L301.7,37.5L304.9,35.2L308,37.9",
      y: [
        [48.8, "$37.50"],
        [15.7, "$38.50"],
      ],
      x: [
        [48, "start", "Sep 9"],
        [142, "middle", "Sep 11"],
        [286.8, "end", "Sep 16"],
      ],
      change: "-2.09%",
      ranges: ["1D", "1W", "1M", "ALL"],
    },
    "long-cane": {
      line: "M45,44.9L57.5,37.6L70,31.8L82.6,30.7L95.1,30.7L107.6,25.5L120.1,16.5L132.7,6L145.2,10.2L157.7,10.2L170.2,40.7L182.8,40.7L195.3,40.2L207.8,40.2L220.3,38.6L232.9,52.8L245.4,46L257.9,45.5L270.4,52.3L283,54.4L295.5,54.4L308,56",
      y: [
        [53.4, "$11.40"],
        [32.3, "$11.60"],
        [11.3, "$11.80"],
      ],
      x: [
        [45, "start", "Sep 9"],
        [145.2, "middle", "Sep 11"],
        [286.8, "end", "Sep 16"],
      ],
      change: "-0.91%",
      ranges: ["1D", "1W", "1M", "ALL"],
    },
  };
let BOARD = Object.entries(NODES).map(([e, t]) => ({
    id: e,
    ...t,
  })),
  COMMODITY_TRADES = ["long-wheat", "short-ewz", "long-cane"];
function useDial(e, t, n, a) {
  let [i, o] = useState({
      at: null,
      ease: false,
    }),
    l = useCallback(
      (e, t = false) =>
        o({
          at: e,
          ease: t,
        }),
      [],
    ),
    s = null !== i.at,
    c = true === useReducedMotion(),
    u = (function (e, t, n) {
      let [a, i] = useState(e),
        o = useRef(e),
        l = useRef(e);
      l.current !== e &&
        ((l.current = e), Math.abs(e - o.current) <= t && (o.current = e));
      useEffect(() => {
        let t = o.current;
        if (t === e) return i(e);
        let r = performance.now(),
          a = 0,
          l = (s) => {
            let c = Math.min((s - r) / n, 1);
            o.current =
              t + (e - t) * (c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2);
            i(o.current);
            c < 1 && (a = requestAnimationFrame(l));
          };
        a = requestAnimationFrame(l);
        return () => cancelAnimationFrame(a);
      }, [e, t, n]);
      return o.current === e ? e : a;
    })(i.at ?? e, c || (s && !i.ease) ? 1 / 0 : 3 * !!s, s ? 260 : 900);
  return useMemo(
    () => ({
      live: e,
      floor: t,
      ceiling: n,
      sim: s ? Math.round(u) : null,
      shown: u,
      write: a,
      set: l,
    }),
    [e, t, n, s, u, a, l],
  );
}
let formatPercent = (e) => `${Math.round(e)}%`,
  formatBillions = (e) => `$${Math.round(e)}B`,
  EDGE_COLOR = "hsl(0 0% 70%)",
  EDGE_LIVE_COLOR = "hsl(0 0% 22%)",
  INLINE_LOGO = "size-[1.05em] shrink-0 overflow-hidden rounded-[25%]",
  POLYMARKET = (
    <Kit.Named
      logo={
        <BrandLogo provider="polymarket" shape="bare" className={INLINE_LOGO} />
      }
    >
      Polymarket
    </Kit.Named>
  ),
  PERPETUAL = (
    <Kit.Venue
      mark={
        <Infinite
          className="size-[14px] shrink-0 stroke-current stroke-[0.4] text-text-tertiary"
          aria-hidden="true"
        />
      }
    >
      Perpetual
    </Kit.Venue>
  );
function AllocationTerms({ size, take, stop }) {
  return (
    <>
      <Kit.W>{"Allocate "}</Kit.W>
      <Kit.Term label="Position size">{size}</Kit.Term>
      <Kit.W> </Kit.W>
      <Kit.Pair
        left={
          <>
            <Kit.W>Take</Kit.W>
            <Kit.Term label="Take profit" sign="up">
              {take}
            </Kit.Term>
          </>
        }
        right={
          <>
            <Kit.W>Stop</Kit.W>
            <Kit.Term label="Stop loss" sign="down">
              {stop}
            </Kit.Term>
          </>
        }
      />
    </>
  );
}
function PredictionTrade({ side, near, off, take }) {
  let i = "Yes" === side ? "buy-yes" : "buy-no";
  return (
    <Kit.PlainCard kind="trade" width={340} near={near} off={off}>
      <Kit.ActionHead />
      <Kit.ActionBody>
        <Kit.Order
          title={
            <>
              <Kit.W>{"Buy "}</Kit.W>
              <Kit.Chip tone={"Yes" === side ? "yes" : "no"}>{side}</Kit.Chip>
              <Kit.W>{" on "}</Kit.W>
              {POLYMARKET}
            </>
          }
        >
          <AllocationTerms size="$250" take={take} stop="−15%" />
        </Kit.Order>
        <Kit.PriceChart
          chart={{
            ...CHARTS[i],
            price: (
              <Price value={"Yes" === side ? "93.85" : "6.15"} suffix="¢" />
            ),
          }}
          heading={
            <Kit.MarketHeading
              image="https://polymarket-upload.s3.us-east-2.amazonaws.com/will-there-be-a-super-el-nino-this-winter-202627-20260721215346737-aDL6k5Xgb8nX.png"
              href="https://polymarket.com/event/will-there-be-a-super-el-nino-this-winter-202627-20260721221614682"
            >
              Will there be a Super El Niño this winter (2026‑27)?
            </Kit.MarketHeading>
          }
        />
      </Kit.ActionBody>
    </Kit.PlainCard>
  );
}
function Price({ value, suffix = "", prefix = "" }) {
  return (
    <span className="inline-flex items-baseline tabular-nums">
      {prefix ? <span className="whitespace-pre">{prefix}</span> : null}
      {value}
      {suffix ? <span className="whitespace-pre">{suffix}</span> : null}
    </span>
  );
}
function PerpTrade({
  id,
  verb,
  logo,
  name,
  venue,
  size,
  terms,
  price,
  near,
  off,
}) {
  return (
    <Kit.PlainCard kind="trade" width={340} near={near} off={off}>
      <Kit.ActionHead />
      <Kit.ActionBody
        foot={
          <Kit.Foot
            terms={
              <>
                <Kit.Chip tone="plain">{terms[0]}</Kit.Chip>
                <Kit.W>{terms[1]}</Kit.W>
              </>
            }
          >
            {PERPETUAL}
          </Kit.Foot>
        }
      >
        <Kit.Order
          title={
            <>
              <Kit.W>{verb} </Kit.W>
              <Kit.Named logo={logo} badge={true}>
                {name}
              </Kit.Named>
              <Kit.W>{" on "}</Kit.W>
              {venue}
            </>
          }
        >
          <AllocationTerms size={size} take="+12%" stop="−5%" />
        </Kit.Order>
        <Kit.PriceChart
          chart={{
            ...CHARTS[id],
            price: <Price prefix="$" value={price} />,
          }}
        />
      </Kit.ActionBody>
    </Kit.PlainCard>
  );
}
function DialSlider({ dial, ink, invite }) {
  let { live, floor, ceiling, shown, write, set } = dial,
    d = (e) => ((e - floor) / (ceiling - floor)) * 100,
    f = useRef(false),
    p = useRef(false),
    [h, m] = useState(invite ? "showing" : "waiting"),
    g = useRef(null);
  useEffect(() => {
    if ("waiting" !== h) return;
    let e = g.current?.closest("[data-strategy-node]"),
      t = () => m("showing");
    e?.addEventListener("pointerenter", t, {
      once: true,
    });
    return () => e?.removeEventListener("pointerenter", t);
  }, [h]);
  useEffect(() => {
    if ("showing" !== h || invite) return;
    let e = setTimeout(() => m("done"), 1e3);
    return () => clearTimeout(e);
  }, [h, invite]);
  let y = () => {
      f.current = false;
      p.current && set(null);
      p.current = false;
    },
    x = {
      left: `calc(7px + (100% - 14px) * ${d(shown) / 100})`,
    },
    v =
      "pointer-events-none absolute top-full mt-1 text-[10px] leading-none font-medium tabular-nums",
    b =
      "pointer-events-none absolute top-1/2 h-2 w-0.5 -translate-y-1/2 rounded-full bg-surface-tertiary-hovered";
  return (
    <div ref={g} className={cn("pb-3.5", ink)}>
      <div className="relative flex h-4 items-center px-0.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-surface-tertiary-hovered"
        />
        <span aria-hidden="true" className={cn(b, "left-0")} />
        <span aria-hidden="true" className={cn(b, "right-0")} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 h-2.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text-tertiary/70"
          style={{
            left: `${d(live)}%`,
          }}
        />
        <span
          aria-hidden="true"
          className={cn(v, "-translate-x-1/2 text-text-tertiary")}
          style={{
            left: `${d(live)}%`,
          }}
        >
          {write(live)}
        </span>
        <span
          aria-hidden="true"
          className={cn(v, "left-0 text-text-tertiary/70")}
        >
          {write(floor)}
        </span>
        <span
          aria-hidden="true"
          className={cn(v, "right-0 text-text-tertiary/70")}
        >
          {write(ceiling)}
        </span>
        <input
          type="range"
          min={floor}
          max={ceiling}
          step="any"
          value={shown}
          aria-label={`Simulate this reading, between ${write(floor)} and ${write(ceiling)}`}
          onChange={(e) => {
            let t = Number(e.target.value);
            Math.abs(t - shown) < (ceiling - floor) / 1e3 ||
              ((p.current = Math.abs(t - live) <= (ceiling - floor) * 0.03),
              set(p.current ? live : t, !f.current),
              (f.current = true),
              m("done"));
          }}
          onPointerDown={() => {
            f.current = false;
            m("done");
          }}
          onPointerUp={y}
          onPointerCancel={y}
          onKeyUp={y}
          className={cn(
            "relative h-0.5 w-full cursor-ew-resize appearance-none rounded-full bg-transparent",
            "[&::-webkit-slider-thumb]:size-2.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[3px] [&::-webkit-slider-thumb]:bg-current",
            "[&::-moz-range-thumb]:size-2.5 [&::-moz-range-thumb]:rounded-[3px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-current",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-[6px] border-[1.5px] border-current/40",
            "scale-75 opacity-0 transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            "group-hover/node:scale-100 group-hover/node:opacity-100",
          )}
          style={x}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full z-elevated mb-1.5 flex -translate-x-1/2 flex-col items-center"
          style={x}
        >
          <span
            className={cn(
              "flex origin-bottom flex-col items-center transition-[opacity,translate,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              "showing" === h
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-0.5 scale-90 opacity-0",
            )}
          >
            <span className="rounded-md bg-surface-inverted px-1.5 py-1 text-[11px] leading-none font-medium whitespace-nowrap text-text-inverted-primary">
              Test me!
            </span>
            <span className="-mt-[3px] size-1.5 rotate-45 rounded-[1px] bg-surface-inverted" />
          </span>
        </span>
      </div>
    </div>
  );
}
function LiveBadge({ dial }) {
  let r = null !== dial.sim,
    n =
      "absolute inset-y-0 left-0 flex items-center gap-1 px-1.5 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  return (
    <button
      type="button"
      onClick={r ? () => dial.set(null) : undefined}
      tabIndex={r ? undefined : -1}
      aria-label={r ? "Reset to the live reading" : "Live"}
      title={r ? "Reset to the live reading" : undefined}
      className={cn(
        "relative h-5 shrink-0 overflow-hidden rounded text-[11px] leading-none font-medium",
        "transition-[width,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        r
          ? "w-[58px] cursor-pointer bg-surface-tertiary-hovered/50 text-text-tertiary hover:bg-text-accent-red/15 hover:text-text-accent-red"
          : "w-[49px] cursor-default bg-text-accent-green/10 text-text-accent-green",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          n,
          r ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        <StatusGlyph
          status={{
            state: "pending",
          }}
          className="text-current"
        />
        Live
      </span>
      <span
        aria-hidden="true"
        className={cn(
          n,
          r ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
        )}
      >
        <RotateLeft size={12} strokeWidth={3} className="shrink-0" />
        <span className="translate-y-px whitespace-nowrap">Reset</span>
      </span>
    </button>
  );
}
function ForecastSignal({ question, tint, ink, dial, invite, near }) {
  return (
    <Kit.SignalCard width={320} tint={tint} ink={ink} near={near}>
      <div className="flex min-w-0 flex-col gap-1.5">
        <Kit.Question>{question}</Kit.Question>
        <Kit.ReadingPanel
          logo={
            <BrandLogo
              provider="tome"
              shape="bare"
              className="size-5 shrink-0 translate-y-px overflow-visible rounded-none [&_path:first-of-type]:[stroke:transparent]"
            />
          }
          source="Tome forecast"
          badge={<LiveBadge dial={dial} />}
          value={dial.write(dial.sim ?? dial.live)}
        >
          <div className="pt-0.5">
            <DialSlider dial={dial} ink={ink} invite={invite} />
          </div>
        </Kit.ReadingPanel>
      </div>
    </Kit.SignalCard>
  );
}
let ENTRANCE_DELAYS = {
    enso: 675,
    "gate-no": 2287.5,
    "buy-no": 4057.5,
  },
  entranceDelay = (e) => ENTRANCE_DELAYS[e] ?? 5827.5,
  BRIDGE_DELAY =
    entranceDelay("gate-chance-low") - 450 + (301.8 / 572.2) * 450 + 12,
  CAMERA_TOUR = [
    [["enso"], 1612.5],
    [["gate-no"], 1770],
    [["buy-no"], 1770],
  ],
  TOUR_LENGTH = 450 + CAMERA_TOUR.reduce((e, [, t]) => e + t, 0) + 1200,
  nodesById = (e) => e.map((e) => NODES[e]);
function homeViewport(e) {
  let t = Math.min(1, e / 1188),
    r = 0.8 * t;
  return {
    x: 90 * t - NODES.enso.x * r,
    y: 180 * t - NODES.enso.y * r,
    zoom: r,
  };
}
function ElNinoGraph({ active = true }) {
  var n, a;
  let i,
    o,
    l,
    s,
    c = useRef(null),
    u = useRef(null),
    d = useInView(c, {
      amount: 0.2,
    }),
    f = useIsMobile(),
    [p, h] = useState(false);
  useEffect(() => {
    active && h(true);
  }, [active]);
  let [m, g] = useState(false),
    y = useCallback(() => g(true), []);
  n = p && active && d;
  i = useReducedMotion();
  o = useRef(0);
  l = useRef(-1);
  s = useRef(false);
  useEffect(() => {
    let e = c.current,
      t = () => {
        s.current = true;
      };
    e?.addEventListener("pointerdown", t);
    return () => e?.removeEventListener("pointerdown", t);
  }, [c]);
  useEffect(() => {
    if (!n) return;
    if (i) return y();
    let e = 0,
      t = performance.now(),
      r = (n) => {
        if (s.current || o.current >= TOUR_LENGTH) return y();
        document.hidden || (o.current += Math.min(n - t, 80));
        t = n;
        let a = 450,
          i = CAMERA_TOUR.findIndex(([, e]) => o.current < (a += e)),
          c = i < 0 ? CAMERA_TOUR.length : i;
        o.current >= 450 &&
          l.current !== c &&
          ((l.current = c),
          c < CAMERA_TOUR.length
            ? u.current?.fit(nodesById(CAMERA_TOUR[c][0]), {
                padding: 0.35,
                maxZoom: 1,
                duration: 825,
              })
            : u.current?.fit(BOARD, {
                padding: 0.2,
                maxZoom: 0.7,
                duration: 1200,
              }));
        e = requestAnimationFrame(r);
      };
    e = requestAnimationFrame(r);
    return () => cancelAnimationFrame(e);
  }, [n, i, u, y]);
  let C = useDial(75, 0, 100, formatPercent),
    w = useDial(125, 60, 190, formatBillions),
    L = {
      stance: (a = C.sim ?? C.live) > 70 ? "above" : a < 70 ? "below" : "at",
      side: a > 93.85 ? "yes" : a < 93.85 ? "no" : "neither",
      big: (w.sim ?? w.live) > 125,
    },
    j =
      null === C.sim
        ? new Set()
        : (function ({ stance, side }) {
            let r = new Set(
              "yes" === side
                ? ["gate-no", "buy-no"]
                : "no" === side
                  ? ["gate-yes", "buy-yes"]
                  : ["gate-yes", "buy-yes", "gate-no", "buy-no"],
            );
            for (let t of "above" === stance
              ? ["exit", "gate-chance-low", "gate-damage-low"]
              : "below" === stance
                ? [...COMMODITY_TRADES, "gate-both"]
                : [
                    ...COMMODITY_TRADES,
                    "exit",
                    "gate-both",
                    "gate-chance-low",
                    "gate-damage-low",
                  ])
              r.add(t);
            return r;
          })(L),
    [A, k] = useState(null),
    S = nearOf(EDGES, A),
    P = {
      chance: formatPercent(C.sim ?? 75),
      damage: formatBillions(w.sim ?? 125),
    },
    Z = (e) => ({
      width: 320,
      met: (function (e, { stance, side, big }) {
        return "gate-both" === e
          ? "above" === stance && big
          : "gate-chance-low" === e
            ? "below" === stance
            : "gate-damage-low" === e
              ? !big
              : "gate-yes" === e
                ? "yes" === side
                : "gate-no" === e && "no" === side;
      })(e, L),
      near: S.has(e),
      off: j.has(e),
    }),
    q = useCallback(
      (e, t) => {
        f
          ? u.current?.fit(nodesById(["enso", "damage"]), {
              padding: 0.12,
              maxZoom: 0.8,
              duration: t,
            })
          : u.current?.setViewport(homeViewport(e), t);
      },
      [f],
    ),
    K = (
      <>
        <Kit.W>{"If El Niño likelihood "}</Kit.W>
        <Kit.Reading tone="chance">{P.chance}</Kit.Reading>
      </>
    ),
    J = (
      <Kit.Chip tone="market" icon={<StreamGlyph />}>
        93.85¢
      </Kit.Chip>
    ),
    et = {
      enso: (
        <ForecastSignal
          question="How likely is a super El Niño?"
          tint="bg-data-pink"
          ink="text-data-pink"
          dial={C}
          invite={true}
          near={S.has("enso")}
        />
      ),
      damage: (
        <ForecastSignal
          question="El Niño estimated damage"
          tint="bg-data-orange"
          ink="text-data-orange"
          dial={w}
          invite={false}
          near={S.has("damage")}
        />
      ),
      "buy-no": (
        <PredictionTrade
          side="No"
          take="+35%"
          near={S.has("buy-no")}
          off={j.has("buy-no")}
        />
      ),
      "buy-yes": (
        <PredictionTrade
          side="Yes"
          take="+3%"
          near={S.has("buy-yes")}
          off={j.has("buy-yes")}
        />
      ),
      "long-wheat": (
        <PerpTrade
          id="long-wheat"
          verb="Long"
          logo={
            <img
              alt=""
              src="/site/wheat.svg"
              className="size-[1.05em] shrink-0 rounded-[25%] object-cover"
            />
          }
          name="WHEAT"
          venue={
            <Kit.Named
              logo={
                <ProtocolLogo
                  protocol="lighter"
                  shape="bare"
                  className={INLINE_LOGO}
                />
              }
            >
              Lighter
            </Kit.Named>
          }
          size="$300"
          terms={["1×", " cross"]}
          price="7.19"
          near={S.has("long-wheat")}
          off={j.has("long-wheat")}
        />
      ),
      "short-ewz": (
        <PerpTrade
          id="short-ewz"
          verb="Short"
          logo={
            <EquityLogo ticker="EWZ" shape="bare" className={INLINE_LOGO} />
          }
          name="EWZ"
          venue={
            <Kit.Named
              logo={
                <ProtocolLogo
                  protocol="hyperliquid"
                  shape="bare"
                  className={INLINE_LOGO}
                />
              }
            >
              Hyperliquid
            </Kit.Named>
          }
          size="$500"
          terms={["2×", " isolated"]}
          price="37.83"
          near={S.has("short-ewz")}
          off={j.has("short-ewz")}
        />
      ),
      "long-cane": (
        <Kit.PlainCard
          kind="trade"
          width={340}
          near={S.has("long-cane")}
          off={j.has("long-cane")}
        >
          <Kit.ActionHead />
          <Kit.ActionBody>
            <Kit.Order
              title={
                <>
                  <Kit.W>{"Buy "}</Kit.W>
                  <Kit.Named
                    logo={
                      <EquityLogo
                        ticker="CANE"
                        shape="bare"
                        className={INLINE_LOGO}
                      />
                    }
                    badge={true}
                  >
                    CANE
                  </Kit.Named>
                  <Kit.W>{" on "}</Kit.W>
                  <Kit.Named
                    logo={
                      <img
                        alt="NYSE"
                        src="/images/nyse-logo.gif"
                        className="size-[1.05em] shrink-0 rounded-[25%] object-cover"
                      />
                    }
                  >
                    NYSE
                  </Kit.Named>
                </>
              }
            >
              <AllocationTerms size="$300" take="+10%" stop="−5%" />
            </Kit.Order>
            <Kit.PriceChart
              chart={{
                ...CHARTS["long-cane"],
                price: <Price prefix="$" value="11.38" />,
              }}
            />
          </Kit.ActionBody>
        </Kit.PlainCard>
      ),
      exit: (
        <Kit.PlainCard
          kind="trade"
          width={340}
          near={S.has("exit")}
          off={j.has("exit")}
        >
          <Kit.ActionHead />
          <Kit.ActionBody>
            <Kit.Order
              instrument={
                <ArrowDoorOut
                  className="size-5 shrink-0 text-data-coral"
                  aria-hidden="true"
                  weight="Filled"
                />
              }
              title={<Kit.W>Exit</Kit.W>}
            >
              <Kit.W>Close all open positions at market</Kit.W>
            </Kit.Order>
          </Kit.ActionBody>
        </Kit.PlainCard>
      ),
      "gate-both": (
        <Kit.TriggerCard {...Z("gate-both")}>
          <Kit.Test>
            {K}
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign=">" />
            <Kit.W>{" "}</Kit.W>
            <Kit.Term label="Chance floor" pen={false}>
              70%
            </Kit.Term>
            <Kit.W> </Kit.W>
            <Kit.Join className="my-1 inline-flex w-full align-middle">
              <Kit.Chip tone="operator">and</Kit.Chip>
            </Kit.Join>
            <br />
            <Kit.W>{"damage "}</Kit.W>
            <Kit.Reading tone="damage">{P.damage}</Kit.Reading>
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign=">" />
            <Kit.W>{" "}</Kit.W>
            <Kit.Term label="Damage floor" pen={false}>
              $125B
            </Kit.Term>
          </Kit.Test>
        </Kit.TriggerCard>
      ),
      "gate-no": (
        <Kit.TriggerCard {...Z("gate-no")}>
          <Kit.Test>
            {K}
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign="<" />
            <Kit.W>{" "}</Kit.W>
            {J}
          </Kit.Test>
        </Kit.TriggerCard>
      ),
      "gate-yes": (
        <Kit.TriggerCard {...Z("gate-yes")}>
          <Kit.Test>
            {K}
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign=">" />
            <Kit.W>{" "}</Kit.W>
            {J}
          </Kit.Test>
        </Kit.TriggerCard>
      ),
      "gate-chance-low": (
        <Kit.TriggerCard {...Z("gate-chance-low")}>
          <Kit.Test>
            {K}
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign="<" />
            <Kit.W>{" "}</Kit.W>
            <Kit.Term label="Chance floor" pen={false}>
              70%
            </Kit.Term>
          </Kit.Test>
        </Kit.TriggerCard>
      ),
      "gate-damage-low": (
        <Kit.TriggerCard {...Z("gate-damage-low")}>
          <Kit.Test>
            <Kit.W>{"If El Niño damage "}</Kit.W>
            <Kit.Reading tone="damage">{P.damage}</Kit.Reading>
            <Kit.W>{" "}</Kit.W>
            <Kit.Compare sign="<" />
            <Kit.W>{" "}</Kit.W>
            <Kit.Term label="Damage floor" pen={false}>
              $125B
            </Kit.Term>
          </Kit.Test>
        </Kit.TriggerCard>
      ),
    };
  return (
    <div ref={c} className="flex min-h-0 w-full flex-1 flex-col gap-3">
      <div
        className={cn(
          "el-nino-graph__entrance",
          "relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-surface-background",
        )}
        data-entrance-ready={p}
      >
        <GraphCanvas
          ref={u}
          board={BOARD}
          defaultViewport={homeViewport(1188)}
          pan={f ? "sideways" : "drag"}
          minZoom={0.2}
          maxZoom={1.4}
          onResize={({ width }) => q(width)}
          className="flex-1"
        >
          {BOARD.map((e) => (
            <BoardNode
              key={e.id}
              id={e.id}
              at={e}
              onHover={k}
              style={{
                "--entrance-delay": `${entranceDelay(e.id)}ms`,
              }}
            >
              {et[e.id]}
            </BoardNode>
          ))}
          <EdgeLayer
            className={cn("el-nino-graph__edges", "absolute top-0 left-0")}
          >
            <defs>
              <DotMarker id="el-nino-dot" color={EDGE_COLOR} />
              <DotMarker id="el-nino-dot-live" color={EDGE_LIVE_COLOR} />
              <ArrowMarker id="el-nino-arrow" color={EDGE_COLOR} />
              <ArrowMarker id="el-nino-arrow-live" color={EDGE_LIVE_COLOR} />
            </defs>
            {EDGES.map((e) => {
              let r = j.has(e.source) || j.has(e.target),
                n = !r && null !== A && (e.source === A || e.target === A);
              return (
                <path
                  key={`${e.source}:${e.target}`}
                  d={e.d}
                  fill="none"
                  data-live={n || undefined}
                  className={"el-nino-graph__edge"}
                  markerStart={`url(#el-nino-dot${n ? "-live" : ""})`}
                  markerEnd={`url(#el-nino-arrow${n ? "-live" : ""})`}
                  style={{
                    stroke: n ? EDGE_LIVE_COLOR : EDGE_COLOR,
                    strokeWidth: n ? 2 : 1.5,
                    strokeDasharray: n ? "4 4" : "4 0",
                    opacity: r ? 0.65 : 1,
                    "--connector-delay": `${Math.max(0, entranceDelay(e.target) - 450)}ms`,
                    "--connector-length": e.length,
                  }}
                />
              );
            })}
            <g
              className={"el-nino-graph__crossing"}
              style={{
                "--bridge-delay": `${BRIDGE_DELAY}ms`,
              }}
            >
              <rect
                x={490}
                y={854.5}
                width={12}
                height={26}
                fill="var(--color-surface-background)"
              />
              <rect
                x={493}
                y={854.5}
                width={6}
                height={26}
                rx={3}
                fill={EDGE_COLOR}
              />
            </g>
          </EdgeLayer>
        </GraphCanvas>
        {f || !m ? null : (
          <div
            className={cn(
              "el-nino-graph__controlsReveal",
              "absolute bottom-5 left-5",
            )}
          >
            <ZoomControls
              camera={u}
              onReset={() => q(u.current?.size().width ?? 0, 300)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
function StreamGlyph() {
  return (
    <SignalStream
      className="size-[1em] shrink-0"
      aria-hidden="true"
      weight="Filled"
    />
  );
}
function ZoomControls({ camera, onReset }) {
  let [a, i] = useState({
      index: null,
      last: 0,
      slide: false,
    }),
    o = (e) =>
      i((t) => ({
        index: e,
        last: e,
        slide: null !== t.index,
      })),
    l = () =>
      i((e) => ({
        ...e,
        index: null,
        slide: false,
      })),
    s = [
      {
        label: "Zoom in",
        icon: Plus,
        onClick: () => camera.current?.zoomBy(1.2, 200),
      },
      {
        label: "Zoom out",
        icon: Minus,
        onClick: () => camera.current?.zoomBy(1 / 1.2, 200),
      },
      {
        label: "Reset view",
        icon: Scan,
        onClick: onReset,
      },
    ];
  return (
    <div
      onPointerLeave={l}
      className={cn(
        "relative flex flex-col gap-1 rounded-lg p-1",
        CONTROL_RING,
        NODE_FILL,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1 left-1 size-7 rounded-md bg-surface-secondary ease-out",
          a.slide
            ? "transition-[translate,opacity] duration-200"
            : "transition-opacity duration-150",
          null === a.index ? "opacity-0" : "opacity-100",
        )}
        style={{
          translate: `0 ${32 * a.last}px`,
        }}
      />
      {s.map(({ label, icon: CIcon_, onClick }, i) => (
        <Button
          key={label}
          variant="v2-ghost"
          size="icon-sm"
          type="button"
          aria-label={label}
          title={label}
          onClick={onClick}
          onPointerEnter={() => o(i)}
          onFocus={() => o(i)}
          onBlur={l}
          className={cn(
            "relative size-7 rounded-md text-text-tertiary hover:bg-transparent hover:text-text-secondary [&_svg]:size-4",
            a.index === i && "text-text-secondary",
          )}
        >
          <CIcon_ />
        </Button>
      ))}
    </div>
  );
}
let PROMPT = "El Niño, what's the trade?",
  PROMPT_WORDS = PROMPT.split(" "),
  FIELD_SLIDE_SECONDS = 0.35 + (PROMPT_WORDS.length - 1) * 0.1 + 0.55,
  DEPART_TRANSITION = {
    duration: 0.65,
    ease: [0.45, 0, 0.75, 0.45],
  },
  RESEARCH_START = 1820 + 1e3 * DEPART_TRANSITION.duration,
  RESEARCH_STEPS = [
    {
      label: "Researching El Niño forecasts and probabilities",
      icon: null,
    },
    {
      label: "Comparing El Niño prediction markets",
      icon: Scale,
    },
    {
      label: "Estimating damage and exposure to wheat, sugar and Brazil",
      icon: ChartNoAxesCombined,
    },
    {
      label: "Building the triggers and trade rules",
      icon: Workflow,
    },
  ];
export function SiteHeroDemo() {
  let e = useRef(null),
    l = usePreviewVisible(e),
    [s, d] = useState(false);
  useEffect(() => {
    l && d(true);
  }, [l]);
  let f = usePrefersReducedMotion(),
    x = useRef(0),
    [v, b] = useState("prompt"),
    [C, w] = useState(false);
  useEffect(() => {
    (f || "prompt" !== v) && startTransition(() => w(true));
  }, [f, v]);
  let [L, j] = useState(0),
    [A, k] = useState(false);
  useEffect(() => {
    if (!l || f || "graph" === v) return;
    let e = 0,
      t = performance.now(),
      r = (n) => {
        document.hidden || (x.current += Math.min(n - t, 100));
        t = n;
        b(
          x.current < 1500
            ? "prompt"
            : x.current < 1820
              ? "press"
              : x.current < RESEARCH_START
                ? "departing"
                : x.current < RESEARCH_START + 660
                  ? "research-0"
                  : x.current < RESEARCH_START + 1320
                    ? "research-1"
                    : x.current < RESEARCH_START + 1980
                      ? "research-2"
                      : x.current < RESEARCH_START + 2640
                        ? "research-3"
                        : x.current < RESEARCH_START + 2640 + 480
                          ? "complete"
                          : x.current < RESEARCH_START + 2640 + 480 + 600
                            ? "exit"
                            : "graph",
        );
        e = requestAnimationFrame(r);
      };
    e = requestAnimationFrame(r);
    return () => cancelAnimationFrame(e);
  }, [l, f, v]);
  let O = v.startsWith("research-")
      ? Number(v.slice(-1))
      : "complete" === v || "exit" === v || "graph" === v
        ? 3
        : -1,
    S = v.startsWith("research-"),
    M = O >= 0,
    E = "departing" === v || M,
    N = f || "exit" === v || "graph" === v,
    T = (A || f) && l,
    P = useMemo(() => <ElNinoGraph active={T} />, [T]);
  return (
    <section
      ref={e}
      className="relative h-full min-h-0 overflow-hidden"
      aria-label="El Niño workflow"
    >
      <AnimatePresence mode="sync">
        {N && (f || A) ? null : (
          <motion.div
            key={`prompt-${L}`}
            className="absolute inset-0 flex items-center justify-center bg-surface-background p-4 md:p-6"
          >
            <motion.div className="relative mx-auto w-full max-w-[540px]">
              <motion.div
                className={cn(
                  "site-hero-demo__composerCloseup",
                  "will-change-transform",
                )}
                initial={false}
                aria-hidden={M}
                inert={E}
                animate={{
                  y: E ? -72 : 0,
                  opacity: +!E,
                  scale: E ? 0.96 : 1,
                }}
                transition={{
                  y: DEPART_TRANSITION,
                  scale: DEPART_TRANSITION,
                  opacity: {
                    duration: 0.25,
                    delay: 0.4 * !!E,
                  },
                }}
              >
                <div
                  className={cn(
                    "mx-auto w-full max-w-[540px]",
                    "site-hero-demo__fieldEntrance",
                  )}
                  data-entered={s}
                  style={{
                    "--field-slide-duration": `${FIELD_SLIDE_SECONDS}s`,
                  }}
                >
                  <SiteComposer>
                    <SiteComposer.Row>
                      <SiteComposer.Input className="pl-0">
                        <p className="px-3 py-2 text-[13px] leading-[1.6] text-text-primary md:text-base">
                          <span className="sr-only">{PROMPT}</span>
                          <span
                            aria-hidden="true"
                            className="flex flex-wrap gap-x-[0.28em]"
                          >
                            {PROMPT_WORDS.map((e, r) => (
                              <span
                                key={r}
                                className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em]"
                              >
                                <motion.span
                                  initial={{
                                    y: "110%",
                                  }}
                                  animate={{
                                    y: s ? 0 : "110%",
                                  }}
                                  transition={{
                                    duration: 0.55,
                                    delay: 0.35 + 0.1 * r,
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
                        <motion.div
                          initial={
                            !f && {
                              opacity: 0,
                              y: 8,
                              scale: 0.85,
                            }
                          }
                          animate={
                            s
                              ? {
                                  opacity: 1,
                                  y: 0,
                                  scale: 1,
                                }
                              : undefined
                          }
                          transition={{
                            duration: 0.35 * !f,
                            delay: 0.6 * !f,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <SiteComposer.IconButton
                            size="md"
                            tone="secondary"
                            aria-label="Microphone"
                            disabled={true}
                          >
                            <Microphone className="size-5" />
                          </SiteComposer.IconButton>
                        </motion.div>
                        <motion.div
                          initial={
                            !f && {
                              opacity: 0,
                              y: 8,
                              scale: 0.85,
                            }
                          }
                          animate={
                            s
                              ? {
                                  opacity: 1,
                                  y: 0,
                                  scale: 1,
                                }
                              : undefined
                          }
                          transition={{
                            duration: 0.35 * !f,
                            delay: 0.7 * !f,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <motion.div
                            initial={false}
                            animate={{
                              scale: s ? ("press" === v ? [1, 0.84, 1] : 1) : 0,
                            }}
                            transition={{
                              duration: "press" === v ? 0.28 : 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <SiteComposer.IconButton
                              size="md"
                              tone="primary"
                              aria-label="View El Niño workflow"
                              onClick={() => {
                                "prompt" === v &&
                                  ((x.current = 1500), b("press"));
                              }}
                            >
                              <Send className="size-5" aria-hidden="true" />
                            </SiteComposer.IconButton>
                          </motion.div>
                        </motion.div>
                      </SiteComposer.Trailing>
                    </SiteComposer.Row>
                  </SiteComposer>
                </div>
              </motion.div>
              {M && (
                <div className="absolute inset-0 flex items-center px-3">
                  <div className={"site-hero-demo__researchCloseup"}>
                    <ol
                      className="flex flex-col gap-1.5"
                      aria-label="Research progress"
                      aria-live="polite"
                    >
                      {RESEARCH_STEPS.map(({ label, icon: CIcon_ }, n) => (
                        <li
                          key={label}
                          data-running={S && n === O ? "" : undefined}
                          data-complete={
                            n < O || (n === O && !S) ? "" : undefined
                          }
                          className={cn(
                            "site-hero-demo__researchRow",
                            "relative grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-2 text-sm leading-5 text-text-tertiary",
                          )}
                          style={{
                            animationDelay: `${660 * n}ms`,
                            visibility: n > O ? "hidden" : undefined,
                          }}
                          aria-hidden={n > O}
                        >
                          {n < O && (
                            <span
                              className="absolute top-5 -bottom-1.5 left-[9px] border-l border-border-primary"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className="relative flex size-5 items-center justify-center"
                            data-activity-icon=""
                            aria-hidden="true"
                          >
                            {null === CIcon_ ? (
                              <AnimatedLogoMark
                                state={S ? "working" : "success"}
                                className="size-5 scale-125"
                              />
                            ) : (
                              <>
                                <span
                                  className={cn(
                                    "site-hero-demo__researchIconLayer",
                                    "site-hero-demo__researchSpinner",
                                  )}
                                >
                                  <Loader2
                                    className="size-4 animate-spin motion-reduce:animate-none"
                                    strokeWidth={1.75}
                                  />
                                </span>
                                <span
                                  className={cn(
                                    "site-hero-demo__researchIconLayer",
                                    "site-hero-demo__researchCompleteIcon",
                                  )}
                                >
                                  <CIcon_
                                    className="size-4"
                                    strokeWidth={1.75}
                                  />
                                </span>
                              </>
                            )}
                          </span>
                          <span data-activity-label="">{label}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
        <motion.div
          key={`graph-${L}`}
          className="absolute inset-0 isolate z-elevated flex min-h-0 flex-col"
          style={{
            willChange: "clip-path",
          }}
          data-grid-revealed={f || A}
          inert={!N || (!f && !A)}
          aria-hidden={!N}
          initial={
            !f && {
              clipPath: "inset(50% 50% 50% 50%)",
            }
          }
          animate={{
            clipPath: N ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)",
          }}
          transition={{
            duration: 0.7875 * !f,
            delay: 0.09 * !f,
            ease: [0.4, 0, 0.2, 1],
          }}
          onAnimationComplete={() => {
            N && startTransition(() => k(true));
          }}
        >
          {C ? P : null}
          {!f && (
            <div
              className={cn(
                "absolute top-4 left-4 z-elevated rounded-lg p-1",
                CONTROL_RING,
                NODE_FILL,
              )}
            >
              <Button
                type="button"
                variant="v2-ghost"
                size="xs"
                onClick={() => {
                  x.current = 0;
                  w(false);
                  k(false);
                  b("prompt");
                  j((e) => e + 1);
                }}
                className="h-7 gap-1.5 rounded-md px-2.5 pt-px text-[13px] text-text-tertiary hover:bg-surface-tertiary hover:text-text-secondary"
              >
                <RotateCcw className="size-3" aria-hidden="true" />
                Replay
              </Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
