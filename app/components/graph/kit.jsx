"use client";
/**
 * Building blocks for strategy graph nodes: signal, trigger and action cards,
 * the inline "phrase" chips used in their copy, and edge markers.
 */
import {
  AngleDown,
  Flash,
  Hourglass,
  Pen,
  Send,
  SignalStream,
} from "@/app/components/icons";
import { cn } from "@/app/components/lib/cn";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { StatusGlyph } from "@/app/components/ui/status-glyph";
import { siteImage } from "@/app/components/lib/site-image";

export function ArrowMarker({ id, color }) {
  return (
    <marker
      id={id}
      viewBox="-10 -10 20 20"
      markerWidth={14}
      markerHeight={14}
      markerUnits="strokeWidth"
      orient="auto-start-reverse"
      refX={0}
      refY={0}
    >
      <polyline
        points="-5,-4 0,0 -5,4 -5,-4"
        stroke={color}
        fill={color}
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </marker>
  );
}
export function DotMarker({ id, color }) {
  return (
    <marker
      id={id}
      markerWidth={8}
      markerHeight={8}
      refX={4}
      refY={4}
      markerUnits="userSpaceOnUse"
    >
      <circle
        cx={4}
        cy={4}
        r={3.5}
        style={{
          fill: color,
        }}
      />
    </marker>
  );
}
export function EdgeLayer({ className, children }) {
  return (
    <svg
      aria-hidden="true"
      width={1}
      height={1}
      className={className}
      overflow="visible"
    >
      {children}
    </svg>
  );
}
export function nearOf(e, t) {
  let r = new Set();
  if (null === t) return r;
  for (let n of (r.add(t), e))
    (n.source === t && r.add(n.target), n.target === t && r.add(n.source));
  return r;
}
function NodeFrame({ kind, width, near, off, className, children }) {
  return (
    <div
      data-strategy-node={kind}
      data-widget-surface="node"
      data-near={near || undefined}
      data-off={off || undefined}
      className={cn(
        "group/node pointer-events-auto relative transition-[filter] duration-300 ease-out",
        "data-[off]:[filter:var(--node-off-filter)]",
        "[--node-ring:var(--color-border-secondary)] data-[near]:[--node-ring:var(--color-border-emphasis)]",
        className,
      )}
      style={{
        width,
      }}
    >
      {children}
    </div>
  );
}
let CARD_BODY =
  "relative flex flex-col gap-1.5 px-1.5 pt-2.5 pb-1.5 transition-shadow duration-150 ease-out";
function PlainCard({ children, ...t }) {
  return (
    <NodeFrame {...t}>
      <div
        className={cn(
          CARD_BODY,
          "rounded-xl bg-surface-secondary shadow-[0_0_0_2.5px_var(--node-ring)]",
        )}
      >
        {children}
      </div>
    </NodeFrame>
  );
}
function FolderOutline({ width, height }) {
  let a = Math.max(height - 10, 42),
    i = width - 10,
    o = `M10 ${a - 2} V14 H86 L100 38 H${i - 2} A2 2 0 0 1 ${i} 40 V${a - 2} A2 2 0 0 1 ${i - 2} ${a} H12 A2 2 0 0 1 10 ${a - 2} Z`,
    l = useId(),
    s = {
      x: -7,
      y: -7,
      width: width + 14,
      height: height + 14,
    };
  return (
    <svg
      aria-hidden="true"
      width={s.width}
      height={s.height}
      viewBox={`${s.x} ${s.y} ${s.width} ${s.height}`}
      className="pointer-events-none absolute"
      style={{
        left: -7,
        top: -7,
      }}
    >
      <mask id={l} maskUnits="userSpaceOnUse" {...s}>
        <rect {...s} fill="white" />
        <path
          d={o}
          fill="black"
          stroke="black"
          strokeWidth={20}
          strokeLinejoin="round"
        />
      </mask>
      <path
        d={o}
        data-folder-outline=""
        mask={`url(#${CSS.escape(l)})`}
        pathLength={100}
        fill="var(--node-ring)"
        stroke="var(--node-ring)"
        strokeWidth={25}
        strokeLinejoin="round"
        className="transition-[fill,stroke] duration-150 ease-out motion-reduce:transition-none"
      />
      <path
        d={o}
        data-folder-fill=""
        fill="var(--color-surface-secondary)"
        stroke="var(--color-surface-secondary)"
        strokeWidth={20}
        strokeLinejoin="round"
      />
    </svg>
  );
}
let PILL_TONES = {
  met: "bg-text-accent-green/10 text-text-accent-green",
  unmet: "bg-surface-tertiary-hovered/50 text-text-tertiary",
  waiting: "bg-text-tertiary/15 text-text-tertiary",
};
function Pill({ tone, live = false, icon, className, children }) {
  return (
    <span
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-1 rounded-[3px] px-[5px] py-[3px] text-[11px] leading-none font-semibold",
        PILL_TONES[tone],
        className,
      )}
    >
      {live ? (
        <StatusGlyph
          status={{
            state: "pending",
          }}
          className="text-current"
        />
      ) : (
        icon
      )}
      <span className={cn("truncate", icon && "self-baseline")}>
        {children}
      </span>
    </span>
  );
}
function Verdict({ met }) {
  let t =
    "min-w-0 max-w-full transition-[opacity,transform] duration-200 ease-out";
  return (
    <span
      data-met={met || undefined}
      className="group/verdict grid min-w-0 justify-items-end *:[grid-area:1/1]"
    >
      <span
        aria-hidden={!met}
        className={cn(
          t,
          "-translate-y-1 opacity-0 group-data-[met]/verdict:translate-y-0 group-data-[met]/verdict:opacity-100",
        )}
      >
        <Pill tone="met">Met</Pill>
      </span>
      <span
        aria-hidden={met}
        className={cn(
          t,
          "translate-y-0 opacity-100 group-data-[met]/verdict:translate-y-1 group-data-[met]/verdict:opacity-0",
        )}
      >
        <Pill tone="unmet">Not met</Pill>
      </span>
    </span>
  );
}
function W({ children }) {
  return <span className="align-middle">{children}</span>;
}
let TINTED = "bg-[color-mix(in_oklab,currentColor_16%,transparent)]",
  CHIP_TONES = {
    chance:
      "bg-[color-mix(in_oklab,var(--color-data-pink)_16%,transparent)] text-data-pink-ink",
    damage:
      "bg-[color-mix(in_oklab,var(--color-data-orange)_16%,transparent)] text-data-orange-ink",
    market: cn(TINTED, "text-data-blue"),
    operator: cn(TINTED, "text-data-blue"),
    yes: cn(TINTED, "text-text-accent-green"),
    no: cn(TINTED, "text-text-accent-red"),
    compare: cn(TINTED, "text-data-sky"),
    signal: cn(TINTED, "text-data-periwinkle"),
    plain: "bg-surface-tertiary text-current",
  };
function ChipValue({ value, wrap = false }) {
  let n = /^(.*\d)(\D+)$/.exec(value);
  return n ? (
    <span className="relative">
      {n[1]}
      <span className="whitespace-pre opacity-70">{n[2]}</span>
    </span>
  ) : (
    <span className={cn("relative min-w-0", !wrap && "truncate")}>{value}</span>
  );
}
function Chip({
  tone,
  icon,
  bold,
  title,
  wrap = false,
  whole = false,
  children,
}) {
  return (
    <span
      data-phrase=""
      title={title ?? children}
      className={cn(
        "mx-px inline-flex h-[calc(1em+8px)] max-w-full items-center justify-center gap-0.5 rounded-[4px] px-1 py-0 align-middle font-sans text-[1em] leading-none whitespace-nowrap tabular-nums",
        bold || /\d/.test(children) ? "font-semibold" : "font-medium",
        wrap &&
          "inline h-auto py-0.5 leading-[inherit] whitespace-normal box-decoration-clone",
        CHIP_TONES[tone],
      )}
    >
      {icon}
      {whole ? (
        <span className="relative">{children}</span>
      ) : (
        <ChipValue value={children} wrap={wrap} />
      )}
    </span>
  );
}
let COMPARE_SIGNS = {
  ">": {
    d: ["M5 2.5 11 8 5 13.5"],
    label: "greater than",
  },
  "<": {
    d: ["M11 2.5 5 8 11 13.5"],
    label: "less than",
  },
  "≤": {
    d: ["M12 2.6 4 6.3 12 10", "M4 13.4H12"],
    label: "less than or equal to",
  },
};
function DottedRule({ className }) {
  return (
    <svg
      aria-hidden="true"
      height={2}
      className={cn("block overflow-visible text-border-secondary", className)}
    >
      <line
        x1={0}
        y1={1}
        x2="100%"
        y2={1}
        pathLength={100}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeDasharray="1 1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
let AXIS_TEXT = {
    fill: "var(--color-icon-secondary)",
    fontSize: 11,
  },
  POLYMARKET_LINK_TITLE = "Open this market on Polymarket";
export function ActionBody({ foot, children }) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex min-w-0 flex-col gap-2">{children}</div>
      {foot}
    </div>
  );
}
export function ActionHead({ pill, glyph, label = "Action" }) {
  return (
    <div className="flex h-5 min-w-0 shrink-0 items-center justify-between gap-2 px-[5px]">
      <span className="flex min-w-0 items-center gap-1.5 text-sm leading-5 font-medium text-text-tertiary">
        <span className="flex size-4 shrink-0 items-center justify-center text-text-icon-muted">
          {glyph ?? (
            <Flash className="size-4" aria-hidden="true" weight="Filled" />
          )}
        </span>
        <span className="truncate">{label}</span>
      </span>
      <span className="flex min-w-0 items-center gap-1.5">
        {pill}
        <span className="-my-1 flex items-center text-text-tertiary/70">
          <AngleDown
            className="size-[18px] rotate-180"
            stroke="currentColor"
            strokeWidth={1.3}
            strokeLinejoin="round"
            aria-hidden="true"
          />
        </span>
      </span>
    </div>
  );
}
export function Compare({ sign }) {
  return (
    <span
      data-phrase=""
      title={sign}
      className={cn(
        "mx-px inline-flex size-[calc(1em+8px)] max-w-full items-center justify-center gap-0.5 rounded-[4px] p-0 align-middle font-sans text-[1em] leading-none font-medium whitespace-nowrap tabular-nums",
        CHIP_TONES.compare,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block size-[0.95em] shrink-0"
      >
        {COMPARE_SIGNS[sign].d.map((e) => (
          <path key={e} d={e} />
        ))}
      </svg>
      <span className="sr-only">{COMPARE_SIGNS[sign].label}</span>
    </span>
  );
}
export function Foot({ children, terms }) {
  return (
    <div className="pt-1.5">
      <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 px-0.5">
        {children}
        {terms ? (
          <p className="ml-auto flex flex-wrap items-center gap-1 text-sm leading-6 font-medium text-text-tertiary">
            {terms}
          </p>
        ) : null}
      </div>
    </div>
  );
}
export function Join({ children, className }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center gap-2 before:h-px before:flex-1 before:bg-border-secondary after:h-px after:flex-1 after:bg-border-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}
export function MarketHeading({ image, href, children }) {
  return (
    <div className="flex min-w-0 items-start gap-2">
      <img
        alt=""
        src={siteImage(image) ?? undefined}
        className="size-6 shrink-0 rounded-[30%] object-cover"
      />
      <p className="min-w-0 text-[13px] leading-snug font-medium text-text-secondary">
        {href ? (
          <a
            title={POLYMARKET_LINK_TITLE}
            className="transition-colors hover:text-text-primary"
          >
            <W>{children}</W>
          </a>
        ) : (
          <W>{children}</W>
        )}
      </p>
    </div>
  );
}
export function Named({ logo, badge, children }) {
  return (
    <span
      data-phrase=""
      className={cn(
        "inline-flex items-center gap-1 align-middle leading-none whitespace-nowrap",
        badge &&
          "mx-px h-[calc(1em+8px)] rounded bg-surface-tertiary px-1 font-semibold",
      )}
    >
      {logo}
      <span className="relative">{children}</span>
    </span>
  );
}
export function Order({ title, instrument, children }) {
  return (
    <>
      <div className="flex min-w-0 items-center gap-1.5 px-[5px]">
        {instrument}
        <p className="min-w-0 text-base leading-7 font-medium break-words text-text-primary">
          {title}
        </p>
      </div>
      {children ? (
        <p className="px-[5px] text-[13px] leading-6 text-text-secondary">
          {children}
        </p>
      ) : null}
    </>
  );
}
export function Pair({ left, right }) {
  return (
    <span
      data-phrase=""
      className="inline-flex items-center gap-1.5 align-middle leading-none"
    >
      <span className="inline-flex items-center gap-1">{left}</span>
      <span
        aria-hidden="true"
        className="h-3 w-px shrink-0 bg-border-secondary"
      />
      <span className="inline-flex items-center gap-1">{right}</span>
    </span>
  );
}
export function PriceChart({ chart, heading }) {
  return (
    <div className="relative flex min-w-0 flex-col gap-1 rounded-lg bg-surface-tertiary px-2 py-1.5">
      {heading ? (
        <div className="mb-1 flex min-w-0 flex-col gap-2">
          {heading}
          <DottedRule className="mx-[0.75px] w-[calc(100%-1.5px)]" />
        </div>
      ) : null}
      <div className="relative z-10 flex h-7 min-w-0 shrink-0 items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="flex items-baseline font-display text-xl font-medium text-text-primary tabular-nums">
            {chart.price}
          </span>
          <span
            className={cn(
              TINTED,
              "inline-flex shrink-0 items-center justify-center rounded-[4px] px-1 py-[3px] font-sans text-[11px] leading-none font-semibold whitespace-nowrap tabular-nums",
              chart.change.startsWith("-")
                ? "text-text-accent-red"
                : "text-text-accent-green",
            )}
          >
            {chart.change}
          </span>
        </span>
        <span className="relative flex shrink-0 items-center gap-2">
          {chart.ranges.map((t) => (
            <span
              key={t}
              className={cn(
                "relative flex items-center text-xs font-medium select-none",
                t === (chart.range ?? "1W")
                  ? "text-text-primary"
                  : "text-text-tertiary",
              )}
            >
              {t}
            </span>
          ))}
        </span>
      </div>
      <div className="relative h-[92px] shrink-0 pt-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 312 84"
          className="h-[84px] w-full max-w-[312px] overflow-visible"
        >
          {chart.y.map(([t, n]) => (
            <text
              key={n}
              x={chart.yAt ?? 20}
              y={t}
              dy="0.355em"
              textAnchor="end"
              {...AXIS_TEXT}
            >
              {n}
            </text>
          ))}
          {chart.x.map(([e, t, n]) => (
            <text key={n} x={e} y={64} dy={8} textAnchor={t} {...AXIS_TEXT}>
              {n}
            </text>
          ))}
          <path
            d={chart.line}
            fill="none"
            stroke={chart.stroke ?? "var(--color-data-blue)"}
            strokeWidth={1.5}
          />
        </svg>
      </div>
    </div>
  );
}
export function Question({ children }) {
  return (
    <p className="min-w-0 px-[5px] text-base leading-snug font-medium text-text-primary">
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </p>
  );
}
export function Reading({ tone, children }) {
  return (
    <Chip
      tone={tone}
      whole={true}
      icon={
        <SignalStream
          className="size-[1em] shrink-0"
          aria-hidden="true"
          weight="Filled"
        />
      }
    >
      {children}
    </Chip>
  );
}
export function ReadingPanel({
  logo,
  source,
  badge,
  value,
  tone = "text-text-primary",
  children,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-lg bg-surface-tertiary px-2 py-2.5">
      <div className="flex min-h-5 min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 px-0.5">
          {logo}
          <p className="truncate text-xs leading-4 font-medium text-text-secondary">
            {source}
          </p>
        </div>
        {badge}
      </div>
      <span
        className={cn(
          "flex min-h-[calc(1lh+6px)] min-w-0 items-center font-display text-2xl",
          tone,
        )}
      >
        <span className="min-w-0 truncate rounded px-1 py-0.5 tabular-nums">
          {value}
        </span>
      </span>
      {children}
    </div>
  );
}
export function SignalCard({
  width,
  tint,
  ink,
  near,
  off,
  label = "Signal",
  icon,
  className,
  children,
}) {
  let s = useRef(null),
    [c, d] = useState(0);
  useLayoutEffect(() => {
    let e = s.current?.parentElement;
    if (!e) return;
    let t = () => d(e.offsetHeight);
    t();
    let r = new ResizeObserver(t);
    r.observe(e);
    return () => r.disconnect();
  }, []);
  return (
    <NodeFrame
      kind="forecast"
      width={width}
      near={near}
      off={off}
      className={className}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-4 h-3 w-11 rounded-t-[4px] shadow-[0_0_0_2.5px_var(--node-ring)]",
          "transition-[translate,box-shadow] duration-300 group-hover/node:translate-y-[3px]",
          "[transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
          tint,
        )}
        style={{
          top: 18,
        }}
      />
      {c > 0 ? <FolderOutline width={width} height={c} /> : null}
      <div
        ref={s}
        className="relative z-elevated"
        style={{
          height: 28,
        }}
      >
        <span className="absolute top-[11px] left-[11px] flex w-fit items-center gap-1.5 text-sm font-medium text-text-tertiary">
          <span className="flex size-4 shrink-0 items-center justify-center text-text-icon-muted">
            {icon ?? (
              <SignalStream
                className={cn("size-4", ink)}
                aria-hidden="true"
                weight="Filled"
              />
            )}
          </span>
          <span>{label}</span>
        </span>
      </div>
      <div className={cn(CARD_BODY, "rounded-xl rounded-tl-none")}>
        {children}
      </div>
    </NodeFrame>
  );
}
export function Term({ label, sign, pen = true, children }) {
  return (
    <span
      data-phrase=""
      title={label}
      className={cn(
        "mx-px inline-flex h-[calc(1em+8px)] items-center gap-1 rounded bg-surface-tertiary px-1 py-0 align-middle text-[1em] leading-none font-semibold text-current tabular-nums transition-colors",
        "up" === sign &&
          "group-hover/node:bg-text-accent-green/15 group-hover/node:text-text-accent-green",
        "down" === sign &&
          "group-hover/node:bg-text-accent-red/15 group-hover/node:text-text-accent-red",
      )}
    >
      <ChipValue value={children} />
      {pen ? (
        <Pen
          className="size-[1em] shrink-0 opacity-60"
          aria-hidden="true"
          weight="Filled"
        />
      ) : null}
    </span>
  );
}
export function Test({ children }) {
  return (
    <p
      data-phrase="trigger"
      className="min-w-0 text-sm leading-5 font-medium text-text-secondary"
    >
      {children}
    </p>
  );
}
export function TriggerCard({
  width,
  met,
  near,
  off,
  collapsed = false,
  fold = true,
  pill,
  children,
}) {
  let d = "duration-200 ease-out motion-reduce:transition-none";
  return (
    <PlainCard kind="gate" width={width} near={near} off={off}>
      <div
        data-collapsed={collapsed || undefined}
        className={cn(
          "group/trigger relative -mx-1.5 -mt-2.5 -mb-1.5 rounded-xl pt-2.5 pr-[11px] pb-[10.3px] pl-[11px]",
          "transition-[padding] data-[collapsed]:py-[7.6px] data-[collapsed]:pl-[33px]",
          d,
        )}
      >
        {fold ? (
          <span className="absolute top-[10px] right-[9px] flex size-6 items-center justify-center text-text-tertiary group-data-[collapsed]/trigger:top-[6.6px]">
            <AngleDown
              className={cn("size-[18px]", !collapsed && "rotate-180")}
              aria-hidden="true"
              weight="Filled"
            />
          </span>
        ) : null}
        <span
          data-met={met || undefined}
          className={cn(
            "absolute top-[10px] left-[11px] flex h-6 items-center gap-1.5 text-text-icon-muted",
            "transition-[color,top] group-data-[collapsed]/trigger:top-[6.6px]",
            "group-data-[collapsed]/trigger:data-[met]:text-text-accent-green",
            d,
          )}
        >
          <span className="flex size-4 shrink-0 items-center justify-center">
            <Hourglass className="size-4" aria-hidden="true" weight="Filled" />
          </span>
          <span className="text-sm font-medium text-text-tertiary group-data-[collapsed]/trigger:hidden">
            Trigger
          </span>
        </span>
        <div
          className={cn(
            "flex h-6 items-center justify-between gap-2 overflow-hidden pr-7 pl-[22px] opacity-100",
            "transition-[height,opacity] group-data-[collapsed]/trigger:h-0 group-data-[collapsed]/trigger:opacity-0",
            d,
          )}
        >
          <span
            aria-hidden="true"
            className="invisible text-sm font-medium text-text-tertiary"
          >
            Trigger
          </span>
          <span className="flex min-w-0 shrink-0">
            {pill ?? <Verdict met={met} />}
          </span>
        </div>
        {children}
      </div>
    </PlainCard>
  );
}
export function Venue({ mark, href, children }) {
  return (
    <div className="flex min-w-0 flex-1 items-start gap-1.5">
      <span className="mt-[5px] flex shrink-0">{mark}</span>
      <p className="min-w-0 flex-1 text-sm leading-6 font-medium text-text-tertiary">
        {href ? (
          <a
            title={POLYMARKET_LINK_TITLE}
            className="transition-colors hover:text-text-primary"
          >
            <W>{children}</W>
          </a>
        ) : (
          <W>{children}</W>
        )}
      </p>
    </div>
  );
}
export { Send, SignalStream, Chip, Pill, PlainCard, W, DottedRule };
