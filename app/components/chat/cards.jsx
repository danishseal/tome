"use client";
/**
 * Rich cards the assistant can attach to a reply. Each one is built from the
 * site's own pieces (graph kit folder cards, research widgets) and rises into
 * view as it scrolls into the thread.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
} from "react";
import { createPortal } from "react-dom";
import SNAPSHOT from "@/app/data/market-snapshot.json";
import { AngleDown, Bell, Eye, Messages } from "@/app/components/icons";
import * as Kit from "@/app/components/graph/kit";
import { cn } from "@/app/components/lib/cn";
import { BrandLogo, EquityLogo } from "@/app/components/ui/logos";
import { MiniChart } from "@/app/components/ui/mini-chart";
import { StatusGlyph } from "@/app/components/ui/status-glyph";
import { Tag } from "@/app/components/ui/tag";
import {
  OptionsFlowCard,
  RangeTabs,
  StockCard,
  TopTradersCard,
} from "@/app/components/widgets/widgets";

const EASE = [0.22, 1, 0.36, 1];

/** The chat's scroll container, so in-view checks use it as the root. */
export const ScrollerContext = createContext(null);

/** Rises into place the first time it scrolls into the thread. */
export function Reveal({ delay = 0, className, children }) {
  const root = useContext(ScrollerContext);
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ root, once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Watch card: signal folder → dashed edge → trigger                   */
/* ------------------------------------------------------------------ */

/** Polyline through `values` in the 312×84 chart box used by PriceChart. */
function linePath(values, { x0 = 28, x1 = 308, y0 = 6, y1 = 56 } = {}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values
    .map((v, i) => {
      const x = x0 + ((x1 - x0) * i) / (values.length - 1);
      const y = y1 - ((v - min) / span) * (y1 - y0);
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join("");
}

const YAMAL_SERIES = [
  14, 14.2, 14.1, 14.5, 14.3, 14.8, 15, 15.2, 15.1, 15.6, 16, 15.8, 16.4, 16.2,
  16.9, 17.3, 17.1, 17.8, 18.2, 18, 20.1, 19.6, 19.9, 20.4, 20.2, 20.8, 21,
  20.7, 21.3, 21.1, 21.6, 22, 21.8, 22.3, 22.1, 22.6, 23, 22.8, 23.3, 23.1,
  24.5, 31.2, 36.8, 35.4, 38.1, 37.2, 39.6, 41.1, 44.6, 49.3, 51.8, 48.4, 46.1,
  44.7, 45.9, 44.2, 43.6, 44.0,
];

const YAMAL_CHART = {
  price: "44.0%",
  change: "+30.0 pp · 1M",
  ranges: [],
  stroke: "var(--color-graphs-line-green)",
  line: linePath(YAMAL_SERIES),
  y: [],
  yAt: 0,
  x: [
    [52, "middle", "Sep 6"],
    [136, "middle", "Sep 15"],
    [218, "middle", "Sep 22"],
    [292, "middle", "Oct 6"],
  ],
};

/** Vertical dashed connector with an arrow head; flows while `live`. */
function DownEdge({ live }) {
  return (
    <svg
      aria-hidden="true"
      width={16}
      height={40}
      viewBox="0 0 16 40"
      className="mx-auto block overflow-visible"
    >
      <defs>
        <Kit.ArrowMarker id="chat-edge-arrow" color="var(--color-border-strong)" />
        <Kit.DotMarker id="chat-edge-dot" color="var(--color-border-strong)" />
      </defs>
      <motion.path
        d="M8 4 V34"
        fill="none"
        stroke="var(--color-border-strong)"
        strokeWidth={1.5}
        strokeDasharray="4 4"
        strokeLinecap="round"
        markerStart="url(#chat-edge-dot)"
        markerEnd="url(#chat-edge-arrow)"
        data-live={live || undefined}
        className="el-nino-graph__edge"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35, ease: "linear" }}
      />
    </svg>
  );
}

const CADENCES = ["Once", "Every time", "Daily digest"];

export function WatchCard({
  title = "Lamine Yamal odds above 65%",
  subject = "Lamine Yamal · Ballon d'Or odds (%)",
  reading = "44",
  threshold = "65",
  chart = YAMAL_CHART,
}) {
  const [cadence, setCadence] = useState(0);
  const [watching, setWatching] = useState(false);
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-3 rounded-xl bg-surface-secondary p-3 text-text-primary">
      <div className="flex flex-col gap-2 px-1">
        <div className="flex items-center gap-2">
          <Bell className="size-4 shrink-0 text-text-icon-muted" weight="Filled" />
          <p className="truncate text-sm font-medium">{title}</p>
        </div>
        <Kit.DottedRule className="w-full" />
      </div>
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => setCadence((c) => (c + 1) % CADENCES.length)}
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-surface-tertiary px-3 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-tertiary-hovered hover:text-text-primary"
        >
          {CADENCES[cadence]}
          <AngleDown className="size-4 text-text-tertiary" weight="Filled" />
        </button>
        <motion.button
          type="button"
          onClick={() => setWatching((w) => !w)}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition-colors duration-200",
            watching
              ? "bg-text-accent-green/15 text-text-accent-green"
              : "bg-button-primary-default text-text-inverted-primary hover:bg-button-primary-hovered",
          )}
        >
          {watching ? (
            <StatusGlyph status={{ state: "pending" }} className="text-current" />
          ) : (
            <Eye className="size-4" weight="Filled" />
          )}
          {watching ? "Watching" : "Watch"}
        </motion.button>
      </div>

      <div className="flex flex-col items-start pt-5">
        <Kit.SignalCard
          width={320}
          tint="bg-data-periwinkle/25"
          ink="text-data-periwinkle"
          near={watching}
          className="max-w-full"
        >
          <Kit.PriceChart
            chart={chart}
            heading={
              <span className="flex items-center gap-1.5 px-0.5 text-sm font-medium text-text-primary">
                <BrandLogo provider="polymarket" className="size-4 shrink-0 rounded-[3px]" />
                <span className="truncate">{subject}</span>
              </span>
            }
          />
        </Kit.SignalCard>
        <div className="w-[320px] max-w-full">
          <DownEdge live={watching} />
        </div>
        <Kit.TriggerCard width={320} collapsed fold={false} met={false} near={watching}>
          <Kit.Test>
            <Kit.W>If odds </Kit.W>
            <Kit.Reading tone="signal">{reading}</Kit.Reading>
            <Kit.W> </Kit.W>
            <Kit.Compare sign=">" />
            <Kit.W> </Kit.W>
            <Kit.Term label="Threshold" pen={false}>
              {threshold}
            </Kit.Term>
          </Kit.Test>
        </Kit.TriggerCard>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Post card: a folder with a matched social post                      */
/* ------------------------------------------------------------------ */

export function PostCard({
  author = "The Associated Press",
  handle = "@AP",
  when = "Feb 25, 3:35 AM",
  tag = "Match",
  excerpt = "BREAKING: Barcelona's Lamine Yamal named FIFA's Best Young Player for a second consecutive year.",
}) {
  return (
    <Kit.SignalCard
      width={340}
      tint="bg-data-blue/25"
      ink="text-data-blue"
      label="Post"
      icon={<Messages className="size-4 text-data-blue" weight="Filled" />}
      className="max-w-full"
    >
      <div className="flex min-w-0 flex-col gap-2 rounded-lg bg-surface-tertiary px-2.5 py-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-[13px] font-black tracking-tight text-black ring-1 ring-border-secondary">
              AP
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-medium text-text-primary">{author}</span>
              <span className="truncate text-xs text-text-tertiary">{handle}</span>
            </span>
          </div>
          <span className="shrink-0 text-xs text-text-tertiary">{when}</span>
        </div>
        <Kit.Pill tone="met">{tag}</Kit.Pill>
        <p className="text-[13px] leading-5 text-text-secondary">{excerpt}</p>
        <div className="flex justify-end pt-1">
          <button
            type="button"
            className="text-[13px] font-medium text-data-blue transition-opacity hover:opacity-70"
          >
            View post
          </button>
        </div>
      </div>
    </Kit.SignalCard>
  );
}

/* ------------------------------------------------------------------ */
/* Stock card that expands to fill the page                            */
/* ------------------------------------------------------------------ */

const STOCK = SNAPSHOT.stock;
const STOCK_RANGES = Object.keys(STOCK.charts);
const STOCK_STATS = [
  { label: "Last close", value: STOCK.lastClose },
  { label: "Avg volume", value: STOCK.avgVolume },
  { label: "Day change", value: STOCK.changeLabel },
  { label: "Symbol", value: STOCK.symbol },
];

function useChartHeight() {
  const [h, setH] = useState(360);
  useEffect(() => {
    const update = () =>
      setH(Math.max(220, Math.min(window.innerHeight * 0.42, 520)));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return h;
}

/** Full-page view: big chart for the selected range, thumbnails for the rest. */
function StockExpanded({ layoutId, onClose }) {
  const [range, setRange] = useState("1D");
  const height = useChartHeight();
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-modal flex items-stretch justify-center p-3 md:p-8">
      <motion.button
        type="button"
        aria-label="Close"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
      />
      <motion.div
        layoutId={layoutId}
        role="dialog"
        aria-modal="true"
        aria-label={`${STOCK.symbol} charts`}
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="relative flex w-full max-w-[1200px] flex-col overflow-hidden rounded-2xl bg-surface-secondary ring-[2.5px] ring-border-secondary"
      >
        <div className="scroll-fade flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.4, delay: 0.25, ease: EASE }}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center gap-3">
              <EquityLogo ticker={STOCK.symbol} className="size-10" />
              <div className="min-w-0 flex-1">
                <p className="text-xl leading-tight font-medium text-text-primary">
                  {STOCK.symbol}
                </p>
                <p className="text-sm text-text-tertiary">NVIDIA Corporation · NASDAQ</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex size-9 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <span className="inline-flex items-center gap-3">
                <span className="font-display text-4xl font-medium tracking-[-0.02em] text-text-primary tabular-nums md:text-5xl">
                  {STOCK.price}
                </span>
                <Tag
                  size="sm"
                  color={STOCK.change > 0 ? "green" : STOCK.change < 0 ? "red" : "gray"}
                >
                  {STOCK.changeLabel}
                </Tag>
              </span>
              <div className="text-sm">
                <RangeTabs ranges={STOCK_RANGES} value={range} onValueChange={setRange} />
              </div>
            </div>

            <div className="rounded-xl bg-surface-tertiary px-3 pt-4 pb-2 md:px-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={range}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <MiniChart chart={STOCK.charts[range]} height={height} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {STOCK_STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex min-w-0 flex-col-reverse gap-2 rounded-lg bg-surface-tertiary p-4"
                >
                  <span className="truncate text-lg leading-6 font-medium tracking-[-0.02em] text-text-primary">
                    {s.value}
                  </span>
                  <span className="truncate text-xs leading-4 text-text-tertiary">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {STOCK_RANGES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  aria-pressed={r === range}
                  className={cn(
                    "flex flex-col gap-2 rounded-xl bg-surface-tertiary p-3 text-left transition-[background-color,box-shadow] duration-200 hover:bg-surface-tertiary-hovered",
                    r === range && "ring-2 ring-border-selected",
                  )}
                >
                  <span className="text-xs font-medium text-text-tertiary">{r}</span>
                  <div className="max-md:[&_text]:hidden">
                    <MiniChart chart={STOCK.charts[r]} height={72} />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}

/** The widget card; clicking it morphs into the full-page view. */
export function ExpandableStockCard() {
  const [open, setOpen] = useState(false);
  const layoutId = `stock-${useId()}`;
  return (
    <>
      <motion.div
        layoutId={layoutId}
        role="button"
        tabIndex={0}
        aria-label={`Expand ${STOCK.symbol} chart`}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className={cn(
          "w-full max-w-[400px] cursor-zoom-in rounded-xl text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none",
          open && "invisible",
        )}
      >
        <StockCard />
      </motion.div>
      <AnimatePresence>
        {open ? (
          <StockExpanded layoutId={layoutId} onClose={() => setOpen(false)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

const WIDGET_WRAP = "w-full max-w-[400px] text-text-primary";

const CARDS = {
  watch: (props) => <WatchCard {...props} />,
  post: (props) => <PostCard {...props} />,
  stock: () => <ExpandableStockCard />,
  options: () => (
    <div className={WIDGET_WRAP}>
      <OptionsFlowCard />
    </div>
  ),
  traders: () => (
    <div className={WIDGET_WRAP}>
      <TopTradersCard />
    </div>
  ),
};

/** Renders a reply's attached cards, each revealed on scroll in turn. */
export function ReplyCards({ cards, stagger = true }) {
  if (!cards?.length) return null;
  return (
    <div className="flex flex-col gap-4 pt-1">
      {cards.map((card, i) => {
        const render = CARDS[card.type];
        if (!render) return null;
        return (
          <Reveal key={`${card.type}-${i}`} delay={stagger ? 0.08 * i : 0}>
            {render(card.props ?? {})}
          </Reveal>
        );
      })}
    </div>
  );
}
