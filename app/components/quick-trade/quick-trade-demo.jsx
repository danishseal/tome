"use client";
/**
 * Quick trade demo: a looping scene that types a prompt, picks the quick
 * action and fills the trade ticket for three different markets.
 */
import CHARTS from "@/app/data/quick-trade-charts.json";
import NumberFlow from "@number-flow/react";
import {
  AngleDown,
  ArchiveBox,
  BoltLightning,
  BookOpen,
  Candle,
  Chart,
  ChartSquare,
  Flash,
  InfoCircle,
  Microphone,
  Pie2,
  Plus,
  RotateLeft,
  SendSolid as Send,
  Setting2,
} from "@/app/components/icons";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowUpRight,
  ChevronDown,
  RotateCcw,
  Triangle,
} from "lucide-react";
import {
  animate,
  cancelFrame,
  collectMotionValues,
  frame,
  interpolate,
  motion,
  useMotionValue,
} from "motion/react";
import {
  useConstant,
  useIsomorphicLayoutEffect,
} from "@/app/components/lib/motion-utils";
import { cn } from "@/app/components/lib/cn";
import { default as Image } from "next/image";
import {
  createElement,
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { BrandLogo, ChainLogo } from "@/app/components/ui/logos";
import {
  ChartPanel,
  HeroStat,
  ResearchCard,
  StatTiles,
} from "@/app/components/ui/chart-panel";
import { usePrefersReducedMotion } from "@/app/components/lib/media";
import { flushSync } from "react-dom";
import { SiteComposer } from "@/app/components/ui/composer";
import { SiteTransactionChip } from "@/app/components/widgets/transaction-chip";

function o(e, t) {
  let a = useMotionValue(t()),
    s = () => a.set(t());
  s();
  useIsomorphicLayoutEffect(() => {
    let t = () => frame.preRender(s, false, true),
      a = e.map((e) => e.on("change", t));
    return () => {
      a.forEach((e) => e());
      cancelFrame(s);
    };
  });
  return a;
}
function m(e, t) {
  let a = useConstant(() => []);
  return o(e, () => {
    a.length = 0;
    let s = e.length;
    for (let t = 0; t < s; t++) a[t] = e[t].get();
    return t(a);
  });
}
function N({ id, highlighted, children }) {
  return (
    <div
      data-suggestion-id={id}
      data-highlighted={highlighted ? "" : undefined}
      className="group/row relative flex min-h-12 items-center gap-1.5 rounded-lg py-2 pr-3 pl-4 select-none"
    >
      <span
        aria-hidden={true}
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 rounded-lg bg-[var(--command-hover)] transition-opacity duration-200 motion-reduce:transition-none",
          highlighted ? "opacity-100" : "opacity-0",
        )}
      />
      {children}
      <span
        aria-hidden={true}
        className="flex h-8 w-8 shrink-0 -translate-y-[1.5px] items-center justify-end"
      >
        <span className="flex size-8 shrink-0 origin-center translate-y-1 scale-0 items-center justify-center rounded-md border-2 border-keycap-edge bg-keycap-face p-1.5 text-text-secondary shadow-[0_3px_0_var(--color-keycap-edge)] transition-[scale,translate] duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] group-data-[highlighted]/row:translate-y-0 group-data-[highlighted]/row:scale-100 motion-reduce:transition-none">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-4 translate-y-px"
          >
            <path
              d="M19 3v6a6 6 0 0 1-6 6H5m5-5-5 5 5 5"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
let w = [
    {
      keys: ["↑", "↓"],
      action: "Navigate",
    },
    {
      keys: ["↵"],
      action: "Select",
    },
    {
      keys: ["Esc"],
      action: "Close",
    },
  ],
  k =
    "h-6 min-w-0 truncate text-[15px] leading-6 font-medium text-text-secondary",
  M = "flex h-6 w-5 shrink-0 items-center justify-center text-icon-secondary";
function S({ offer, icon, highlighted }) {
  return (
    <div
      data-composer-suggestions=""
      className="absolute top-[calc(100%+8px)] left-0 w-full rounded-md bg-surface-secondary p-2 [--command-hover:color-mix(in_srgb,var(--color-surface-secondary)_65%,var(--color-surface-tertiary))]"
    >
      <div className="relative isolate">
        <div data-suggestion-row="">
          <div className="px-2 pt-3 pb-2 text-[15px] font-medium text-text-tertiary">
            <span className="flex items-center gap-2">
              <BoltLightning
                weight="Filled"
                aria-hidden={true}
                className="size-4 text-text-secondary"
              />
              Quick actions
            </span>
          </div>
          <N id="quick-trade" highlighted={highlighted}>
            <span className={M}>
              <Flash weight="Filled" className="size-4" />
            </span>
            <span className="flex min-h-6 shrink-0 items-center gap-2">
              <span className={k}>Quick Trade:</span>
            </span>
            <span className="h-6 min-w-0 truncate rounded-md bg-surface-tertiary px-2 text-xs leading-6 font-medium text-text-primary">
              {offer}
            </span>
            <Image
              src={icon}
              alt=""
              className="size-5 shrink-0 rounded-md object-cover"
            />
            <span className="flex-1" />
          </N>
        </div>
        <div data-suggestion-row="">
          <N id="portfolio-shortcut" highlighted={false}>
            <span className={M}>
              <Pie2 weight="Filled" className="size-4" />
            </span>
            <span className="flex min-h-6 min-w-0 flex-1 items-center gap-2">
              <span className={k}>Portfolio</span>
            </span>
          </N>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-emphasis px-2 pt-3 pb-3 text-xs text-text-tertiary">
        {w.map(({ keys, action }) => (
          <span key={action} className="inline-flex items-center gap-1.5">
            {keys.map((e) => (
              <kbd
                key={e}
                className={cn(
                  "relative inline-flex h-7 shrink-0 items-center justify-center rounded-md border-2 border-border-secondary bg-surface-secondary font-sans whitespace-nowrap text-text-secondary shadow-[0_3px_0_var(--color-border-secondary)]",
                  "Esc" === e ? "px-1.5" : "aspect-square w-7",
                )}
              >
                {e}
              </kbd>
            ))}
            <span className="font-medium">{action}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
function W(e, t) {
  if ("string" == typeof e) return e;
  let [s, r, ...i] = e;
  return createElement(
    s,
    {
      key: t,
      ...r,
    },
    ...i.map(W),
  );
}
function X({ market, width, height }) {
  let [, , ...r] = CHARTS[market];
  return (
    <svg
      aria-hidden={true}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="block"
    >
      {r.map(W)}
    </svg>
  );
}
let K = {
    duration: 650,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  Y = {
    getDelta: (e, t, a) => (e === t ? a.length : undefined),
  };
function J({ text, cycle }) {
  let r = useRef(null),
    [i, n] = useState(cycle),
    [l, L] = useState(cycle),
    c = i !== cycle,
    o = !c && l !== cycle;
  useLayoutEffect(() => {
    if (c) n(cycle);
    else if (o) {
      var e;
      e = r.current;
      e?.shadowRoot
        ?.querySelectorAll('[part~="digit"], [part~="symbol"]')
        .forEach((e, t) => {
          let a = Math.min(35 * t, 280);
          for (let t of e.getAnimations({
            subtree: true,
          }))
            t.effect?.updateTiming({
              delay: a,
              fill: "backwards",
              duration: Math.max(0, K.duration - a),
            });
        });
      L(cycle);
    }
  }, [c, o, cycle]);
  let [d, x = ""] = text.split("."),
    m = {
      minimumIntegerDigits: c ? d.length : 1,
      minimumFractionDigits: x.length,
      maximumFractionDigits: x.length,
    };
  return (
    <NumberFlow
      ref={r}
      className="tabular-nums [&::part(fraction)]:overflow-clip [&::part(fraction)]:text-[0.66em] [&::part(fraction)]:text-text-tertiary"
      locales="en-US"
      value={c ? 0 : Number(text)}
      format={m}
      animated={!c}
      plugins={o ? [Y] : undefined}
      transformTiming={K}
      spinTiming={K}
      opacityTiming={K}
    />
  );
}
let ee = {
    src: "/site/quick-trade/oai.webp",
    width: 96,
    height: 96,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4TGQAAAAvB8ABAM1VICICHghADgIAAID7fZMBAAKBKAUggAAQIAAAAAAAAAAAAAAAAgEIAAEYLCAIAEQ0v70AAEBEZIYmUvxh3XyEnvtzHwHiOeK7snGibF6humSb+gLNWLmphdphXjoC",
  },
  et = {
    src: "/site/quick-trade/rams.webp",
    width: 128,
    height: 128,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL:
      "data:image/webp;base64,UklGRogBAABXRUJQVlA4THsBAAAvB8ABEM1VICICHgiADQIAAID/PwV+KupRAQkAIAIAAAAAAAEAAAAAAAAAAAAAAADAASkeehXqXMsCAADwQABsEAAAAM7/1b5/iiigg0ABAAAAAAAAAAAAAAAAAAAAAAAAAACAQgIuFHBO/9fyQABsEAAAAM6/pmFQJVWIEAACAAgAcBCAAwAAAAAAAACIAAIAEAAABOBK/JyiK+J+DwQgCA0AAOD8LyVEDwBCAMQXIB4AAAGCiAQQaYAAQRAECAABAQEUAgAFKClCA8TA8FWOnoRYIXnf0qfdGRZu1TnT77iGGsUXQoEkYh0Jo/JhnWhyt0Qlp7XzHENJPyVEFuc48CVRloPDnAzTNkI2j+wE3Z+s4Z2cYKD1rKqXThvPl+W/PT2e2ID8bsv03WjS89riveduMJ51886RJlBv65mS8CIhX2wouGSidcps3ZuxGUXFPvhWYM3O6r3HvWXw9o5MZlE5l5FpxP78tGWh/kXIV4IoPKSjDPAdoIIHAA==",
  },
  ea = {
    src: "/site/quick-trade/tsla.webp",
    width: 96,
    height: 96,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL:
      "data:image/webp;base64,UklGRlIBAABXRUJQVlA4TEYBAAAvB8ABEM1VICICHghQDioAAIB3v/bZBKEAAAAgAAAAAAAAAAAAAAAAAAAAAAAAABCABIATpRrp2rMNAADwQAByEAAAAM7/oLQCgcICgAAAAAAAAAAAAACUQYAKAAAAAAAAkABABfqX1Qb0AgXNAyFGQAAAADj/WwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC+Ng8EBAcBAADg/C8AAAoBqAUyCAAAAAAAIAYACgAAACACAAAAAAAQUFtiFCo8MCiwyal/+7tO9+Up/bEDkD1VGifebttyFSkYqcRLVBSV+ucaGVNvKT/bbxLzGxtvTGk0E60N/9A0Z/7dzRs3rFOvtBMne9rHnYgs8855WcgIGTDx0c+7e77P/KMOg34AUI53MV5sdOz+SQgAUPHD81ZZu6mFnkPtAFAD1QXajgAABQ==",
  };
let er = {
    rams: et,
    oai: ee,
    tsla: ea,
  },
  ei = "inline-block py-[calc(round(nearest,0.125em,1px)*2)] leading-none",
  en = (
    <AngleDown
      weight="Filled"
      aria-hidden={true}
      className="size-4 shrink-0 text-icon-tertiary"
    />
  );
function CEl_({ src, shape, className }) {
  return (
    <span
      aria-hidden={true}
      data-logo-shape={shape}
      className={cn(
        "inline-block shrink-0 overflow-hidden",
        "square" === shape ? "rounded-[0.2em]" : "rounded-full",
        className,
      )}
    >
      <Image src={src} alt="" className="size-full object-contain" />
    </span>
  );
}
function CEL_({ market }) {
  let a = {
      rams: "Polymarket",
      oai: "Hyperliquid",
      tsla: "Robinhood",
    }[market],
    s = "size-4 shrink-0";
  return (
    <span className="inline-flex min-w-0 items-center gap-1 rounded-lg bg-surface-tertiary/50 p-1.5 font-sans text-xs leading-5 font-medium text-text-secondary">
      <span className="flex items-center gap-2">
        {"rams" === market ? (
          <BrandLogo
            decorative={true}
            shape="square"
            provider="polymarket"
            className={s}
          />
        ) : (
          <ChainLogo
            decorative={true}
            shape="square"
            chain={a.toLowerCase()}
            className={s}
          />
        )}
        {a}
      </span>
      {en}
    </span>
  );
}
let ec = (
  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg text-text-tertiary">
    <Setting2 weight="Filled" className="size-[1.15rem]" />
  </span>
);
function CEo_({ className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary",
        className,
      )}
    >
      <span className="flex items-center gap-1.5">
        <ArchiveBox
          weight="Filled"
          aria-hidden={true}
          className="size-4 shrink-0 text-icon-tertiary"
        />
        Market order
      </span>
      {en}
    </span>
  );
}
function CEd_({ text, cycle }) {
  let s = text.indexOf(".");
  return (
    <span className="relative inline-grid min-w-0 max-w-full align-top">
      <span
        aria-hidden={true}
        className="invisible col-start-1 row-start-1 min-w-0 overflow-hidden pr-6 font-medium tracking-tight whitespace-pre tabular-nums"
      >
        {s < 0 ? (
          text
        ) : (
          <>
            {text.slice(0, s)}
            <span className="text-[0.66em] leading-none text-text-tertiary">
              {text.slice(s)}
            </span>
          </>
        )}
      </span>
      <span
        data-amount-readout={true}
        className="pointer-events-none absolute inset-y-0 right-6 left-0 flex items-center overflow-hidden font-medium tracking-tight text-text-primary tabular-nums"
      >
        <span className="shrink-0">
          <J text={text} cycle={cycle} />
        </span>
      </span>
    </span>
  );
}
function CEx_({
  label,
  icon,
  strong = true,
  receive = false,
  controls,
  footer,
  children,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-xl px-4 pt-2 pb-2 font-medium",
        receive ? "bg-surface-receive" : "border-2 border-border-primary",
        receive && undefined === footer && "pb-3",
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs leading-4 text-text-tertiary">
          <div className="flex min-w-0 items-center gap-1.5">
            {icon}
            <div
              className={cn(
                "min-w-0 truncate",
                strong ? "font-semibold" : "font-medium",
              )}
            >
              {label}
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1.5">{controls}</span>
        </div>
        <div className="-mx-2 -my-1 min-w-0 overflow-hidden px-2 py-1">
          {children}
        </div>
        {undefined === footer ? null : (
          <div className="flex min-h-6 items-center justify-between gap-3 text-[11px] leading-4 text-text-tertiary">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
let em = "size-[18px] shrink-0 text-text-icon-muted";
function CEh_({ disabled = false }) {
  let a = cn(
    "flex h-8 items-center rounded-lg bg-surface-tertiary/50 px-2.5 text-sm font-medium text-text-secondary",
    disabled && "opacity-40",
  );
  return (
    <>
      <span className={a}>50%</span>
      <span className={a}>Max</span>
      <span className="flex min-h-9 min-w-0 items-center">
        <span className="inline-flex h-9 items-center gap-1 rounded-lg bg-surface-secondary px-2 text-sm font-medium text-text-primary">
          <span className="flex items-center gap-1.5">
            <Image
              src="/cash.svg"
              alt=""
              width={20}
              height={20}
              className="size-5 shrink-0"
            />
            Cash
          </span>
          {en}
        </span>
      </span>
    </>
  );
}
function CEu_({ quick, active = true }) {
  return (
    <>
      <span
        className={cn(
          "-ml-1 flex h-5 min-w-0 shrink items-center gap-1 rounded-md px-1 text-xs font-medium text-text-tertiary",
          active && "bg-surface-tertiary/50",
        )}
      >
        <span className="min-w-0 truncate">Cash</span>
        <span className="shrink-0 text-text-secondary tabular-nums">
          $2,480.55
        </span>
      </span>
      <span className="-mr-1 flex h-5 shrink-0 items-center gap-1 rounded-md bg-surface-tertiary/50 px-1 text-text-tertiary">
        <span className="flex min-w-0 shrink items-center gap-1 text-xs font-medium text-text-tertiary">
          <span className="min-w-0 truncate">Quick</span>
          <span
            className={cn(
              "shrink-0 tabular-nums",
              "—" !== quick && "text-text-secondary",
            )}
          >
            {quick}
          </span>
        </span>
        <Plus aria-hidden={true} className="size-3 shrink-0" />
      </span>
    </>
  );
}
function CEp_({ amount, cycle }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="block min-w-0 text-[2rem] leading-9">
        <span className="flex min-w-0 items-baseline">
          <span aria-hidden={true} className="shrink-0">
            $
          </span>
          <CEd_ text={amount} cycle={cycle} />
        </span>
      </span>
    </div>
  );
}
function CEf_({ held = false }) {
  return (
    <div className="relative z-elevated -my-3.5 flex h-9 items-center justify-center">
      <span
        className={cn(
          "relative flex size-9 items-center justify-center overflow-hidden rounded-xl bg-surface-tertiary shadow-[0_0_0_4px_var(--color-surface-secondary)]",
          held ? "text-text-tertiary" : "text-text-secondary",
        )}
      >
        <ArrowDown aria-hidden={true} className="size-4" />
      </span>
    </div>
  );
}
function CEA_({ market, children }) {
  let s = market.toUpperCase();
  return (
    <span className="flex min-h-9 min-w-0 items-center">
      <span
        className={cn(
          "-mr-2 flex h-8 shrink-0 items-center rounded-lg bg-surface-tertiary/70 font-sans text-xs leading-5 font-medium text-text-primary",
          "rams" === market ? "p-0" : "p-1.5",
        )}
      >
        {"rams" === market ? (
          <span className="flex w-max max-w-full min-w-0 items-center gap-2 self-stretch rounded-md p-1.5 whitespace-nowrap">
            <CEl_ src={et} shape="square" className="size-4" />
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="max-w-24 min-w-0 truncate">Rams</span>
              <span className="shrink-0 rounded bg-text-primary/10 px-1.5 text-[13px] leading-5 font-medium text-text-primary tabular-nums">
                59.5¢
              </span>
            </span>
            {en}
          </span>
        ) : (
          <>
            <span className="flex items-center gap-2 rounded-l-md">
              <CEl_ src={er[market]} shape="circle" className="size-4" />
              <span className="max-w-24 min-w-0 truncate">{s}</span>
            </span>
            <span className="ml-1 flex min-w-0 items-center gap-1 self-stretch">
              {en}
            </span>
          </>
        )}
      </span>
      {children}
    </span>
  );
}
function CEy_({ label, ready }) {
  return (
    <div className="flex items-center gap-2">
      <div className="min-w-0 flex-1">
        <span
          data-quick-trade-submit=""
          className={cn(
            "relative inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-md px-4 text-sm font-medium whitespace-nowrap",
            ready
              ? "bg-button-primary-default text-text-inverted-primary"
              : "bg-surface-tertiary/60 text-text-secondary transition-all duration-300 ease-out",
          )}
        >
          <span className="min-w-0 truncate">{label}</span>
        </span>
      </div>
      <span className="relative inline-flex aspect-square size-10 shrink-0 items-center justify-center rounded-lg font-medium text-text-quaternary ring-[2.5px] ring-surface-tertiary/60 ring-inset">
        <InfoCircle weight="Filled" aria-hidden={true} className="size-5" />
      </span>
    </div>
  );
}
function CEg_({ market, cycle }) {
  let s = "oai" === market;
  return (
    <section
      aria-label="Quick Trade"
      data-quick-trade-panel="trade"
      className="relative isolate flex w-full flex-col overflow-hidden rounded-xl border-[2.5px] border-border-secondary bg-surface-primary"
    >
      <div className="flex flex-col gap-3 p-2">
        <div className="flex min-w-0 shrink-0 items-center justify-between gap-3 pl-1.5">
          <h2 className="flex shrink-0 items-center gap-1.5 font-sans text-sm font-medium text-text-tertiary">
            <Flash
              weight="Filled"
              aria-hidden={true}
              className="size-4 shrink-0"
            />
            Quick Trade
          </h2>
          <div className="flex items-center gap-2">
            <CEL_ market={market} />
            {"rams" === market ? null : ec}
          </div>
        </div>
        <section aria-label="Order" className="flex flex-col gap-2">
          {"rams" === market ? (
            <div className="flex items-center gap-2 pl-1.5">
              <CEo_ />
              <div className="ml-auto">{ec}</div>
            </div>
          ) : s ? (
            <>
              <div className="flex items-center gap-2 pl-1.5">
                <div className="flex items-center gap-3 font-sans text-xs font-medium">
                  <span className="text-text-tertiary">Spot</span>
                  <span className="text-text-primary">Perp</span>
                </div>
                <CEo_ className="ml-auto" />
              </div>
              <div className="relative isolate mb-2 grid grid-cols-2 gap-1 rounded-xl border border-border-secondary bg-surface-tertiary/60 p-1 text-sm font-semibold whitespace-nowrap">
                <span
                  aria-hidden={true}
                  className="pointer-events-none absolute inset-y-1 left-1 z-0 w-[calc(50%_-_6px)] rounded-lg bg-text-accent-green/15"
                />
                <span className="relative z-10 grid min-h-11 place-items-center px-3 text-text-accent-green-light">
                  Buy / Long
                </span>
                <span className="relative z-10 grid min-h-11 place-items-center px-3 text-text-secondary">
                  Sell / Short
                </span>
              </div>
            </>
          ) : null}
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-col">
              <CEx_
                label={s ? "Collateral" : "Pay"}
                strong={!s}
                icon={
                  s ? null : (
                    <ArrowUpRight
                      aria-hidden={true}
                      strokeWidth={2.5}
                      className={em}
                    />
                  )
                }
                controls={<CEh_ disabled={s} />}
                footer={<CEu_ quick={s ? "—" : "$0"} active={!s} />}
              >
                <CEp_ amount={ev[market].pay} cycle={cycle} />
              </CEx_>
              <CEf_ held={s} />
              {ev[market].receive(cycle)}
            </div>
            {s ? <CEC_ /> : null}
            <CEy_ label={ev[market].submit} ready={"tsla" === market} />
          </div>
        </section>
      </div>
    </section>
  );
}
function CEC_() {
  let e = "min-w-0 rounded-md bg-surface-tertiary/40 px-2 py-1.5",
    a = "text-[10px] text-text-tertiary",
    s = "mt-0.5 text-sm break-words text-text-primary tabular-nums";
  return (
    <dl className="grid auto-cols-fr grid-flow-col gap-2 text-xs text-text-secondary">
      <div className={e}>
        <dt className={a}>Order value at mark</dt>
        <dd className={s}>
          ≈ $46<span className="text-[0.85em] text-text-tertiary">.12</span>
        </dd>
      </div>
      <div className={e}>
        <dt className={a}>Max slippage</dt>
        <dd className={s}>5%</dd>
      </div>
      <div className={e}>
        <dt className={a}>Liquidation</dt>
        <dd className={s}>$1,455</dd>
      </div>
    </dl>
  );
}
let ej = "text-[2rem] leading-9 font-medium",
  ev = {
    rams: {
      pay: "10",
      submit: "Buy Rams",
      receive: (e) => (
        <CEx_
          receive={true}
          label="Receive"
          icon={
            <ArrowDownLeft
              aria-hidden={true}
              strokeWidth={2.5}
              className={em}
            />
          }
          controls={<CEA_ market="rams" />}
          footer={null}
        >
          <div className="min-h-20">
            <p
              className={cn(
                "grid grid-cols-1 items-baseline gap-x-3 gap-y-2 text-text-primary tabular-nums",
                ej,
              )}
            >
              <span className="flex min-w-0 items-baseline">
                <CEd_ text="16.34" cycle={e} />
                <span className="ml-2 shrink-0 text-sm font-normal tracking-normal text-text-tertiary">
                  shares
                </span>
              </span>
              <span className="col-span-full row-start-2 flex items-baseline gap-1 text-xs leading-5 font-normal text-text-tertiary">
                <CEl_ src={et} shape="square" className="size-4 self-center" />
                <span>shares</span>
                <span>at</span>
                <span className="inline-flex items-center rounded-md bg-text-primary/5 px-1.5 py-0.5 text-xs leading-4 text-text-secondary">
                  59.5¢
                </span>
              </span>
            </p>
          </div>
        </CEx_>
      ),
    },
    oai: {
      pay: "10",
      submit: "Long OAI 5×",
      receive: (e) => (
        <CEx_
          receive={true}
          label="Order size"
          controls={<CEA_ market="oai" />}
        >
          <div className="flex min-w-0 flex-col gap-2">
            <div
              className={cn(
                "flex min-w-0 items-baseline gap-2 tabular-nums",
                ej,
              )}
            >
              <span className="block min-w-0 flex-1">
                <CEd_ text="0.028" cycle={e} />
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-col text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-text-secondary">Leverage</span>
              <span className="ml-auto text-text-tertiary tabular-nums">
                Max 6x
              </span>
              <span className="rounded-md bg-surface-tertiary px-1.5 py-0.5 font-medium text-text-secondary tabular-nums">
                <span className={ei}>5</span>x
              </span>
            </div>
            <div className="flex h-6 w-full items-center">
              <div className="relative h-0.5 w-full rounded-full bg-border-secondary">
                <div className="h-0.5 w-[79.12%] rounded-full bg-text-tertiary" />
                <div className="absolute top-1/2 left-[79.12%] size-3 -translate-1/2 rounded-[4px] bg-text-secondary shadow-[0_0_0_3px_var(--color-surface-secondary)]" />
              </div>
            </div>
          </div>
        </CEx_>
      ),
    },
    tsla: {
      pay: "50",
      submit: "Buy TSLA",
      receive: (e) => (
        <CEx_
          receive={true}
          label="Receive"
          icon={
            <ArrowDownLeft
              aria-hidden={true}
              strokeWidth={2.5}
              className={em}
            />
          }
          controls={<CEA_ market="tsla" />}
          footer={null}
        >
          <div className="min-h-20">
            <span className={cn("block min-w-0", ej)}>
              <CEd_ text="0.13136007" cycle={e} />
            </span>
          </div>
        </CEx_>
      ),
    },
  };
function CEb_({ market, title, tag, className }) {
  return (
    <div className="flex items-center gap-1 px-1.5">
      <div className="mr-1 flex size-7 shrink-0 items-center justify-center">
        <CEl_ src={er[market]} shape="circle" className="size-7" />
      </div>
      <div className="flex min-h-5 min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <p
          className={cn(
            "truncate text-widget-title leading-6 font-medium text-text-primary",
            className,
          )}
        >
          {title}
        </p>
        {tag ? (
          <span className="inline-flex items-center justify-center rounded-[4px] bg-[color-mix(in_oklab,currentColor_16%,transparent)] px-1 py-[3px] font-sans text-[11px] leading-none font-medium whitespace-nowrap text-text-secondary">
            {tag}
          </span>
        ) : null}
      </div>
    </div>
  );
}
function CEN_({ tabs, className }) {
  return (
    <div className={cn("relative flex w-full items-center gap-5", className)}>
      {tabs.map((e, a) => (
        <span
          key={e.label}
          className={cn(
            "relative flex items-center px-3 pb-2 font-sans text-xs font-medium",
            0 === a ? "text-text-primary" : "text-text-tertiary",
          )}
        >
          {0 === a ? (
            <>
              <span
                aria-hidden={true}
                className="inline-flex w-[1.5rem] justify-start overflow-hidden text-text-secondary [&>svg]:size-3.5 [&>svg]:shrink-0"
              >
                {e.icon}
              </span>
              <span
                data-tabs-indicator=""
                className="absolute inset-x-0 bottom-0 z-10 h-0.5 bg-text-primary"
              />
            </>
          ) : null}
          {e.label}
        </span>
      ))}
      <span className="absolute inset-x-0 bottom-0 h-px bg-border-secondary" />
    </div>
  );
}
function CEw_({ ranges, large = false }) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center font-medium select-none",
        large ? "ml-auto gap-4 text-base" : "gap-3 text-xs",
      )}
    >
      {ranges.map((e) => (
        <span
          key={e}
          className={"1D" === e ? "text-text-primary" : "text-text-tertiary"}
        >
          {e}
        </span>
      ))}
    </div>
  );
}
let ek = "h-full min-h-0 px-2.5 pt-2 pb-2.5 ring-inset",
  eM = {
    rams: function () {
      return (
        <ResearchCard stack={true} className={ek}>
          <CEb_
            market="rams"
            title="Buffalo Bills vs. Los Angeles Rams"
            className="capitalize"
          />
          <div className="flex flex-1 flex-col">
            <CEN_
              className="mb-2"
              tabs={[
                {
                  label: "Chart",
                  icon: <ChartSquare weight="Filled" />,
                },
                {
                  label: "Statistics",
                  icon: <Chart weight="Filled" />,
                },
                {
                  label: "Order book",
                  icon: <BookOpen weight="Filled" />,
                },
              ]}
            />
            <p className="mb-2 text-widget-caption text-text-tertiary">
              Polymarket US · Recorded Oct 5, 2026 · Order-book prices
            </p>
            <div className="flex flex-col gap-3 rounded-lg bg-surface-tertiary/50 p-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <span className="inline-flex shrink-0 items-baseline gap-1 text-base font-medium text-text-secondary tabular-nums">
                  $16,336
                  <span className="font-normal text-text-tertiary">Vol.</span>
                </span>
                <CEw_ large={true} ranges={["1H", "6H", "1D", "1W", "1M"]} />
              </div>
              <div className="h-[220px]">
                <X market="polymarket" width={520} height={220} />
              </div>
            </div>
            <div className="flex min-h-11 w-full items-center gap-3 rounded-lg p-2">
              <p className="min-w-0 flex-1 truncate text-2xl font-medium text-text-primary">
                Rams
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-2xl font-medium text-text-primary tabular-nums">
                  <span className={ei}>59.5%</span>
                </span>
                <span className="inline-flex items-center justify-center gap-1 rounded-[4px] bg-[color-mix(in_oklab,currentColor_16%,transparent)] px-1.5 py-0.5 font-sans text-xs leading-none font-medium whitespace-nowrap text-text-accent-green tabular-nums">
                  <Triangle
                    aria-hidden={true}
                    fill="currentColor"
                    className="size-2 shrink-0"
                  />
                  <span className={ei}>70.0%</span>
                </span>
              </div>
              <ChevronDown
                aria-hidden={true}
                className="size-4 shrink-0 text-text-icon-muted"
              />
            </div>
          </div>
        </ResearchCard>
      );
    },
    oai: function () {
      let e = "min-w-0 space-y-0.5 rounded-lg bg-surface-tertiary px-3 py-1.5",
        a =
          "flex flex-wrap items-baseline gap-x-1 text-base font-medium tabular-nums";
      return (
        <ResearchCard
          stack={true}
          className="h-full min-h-0 gap-3 px-3.5 py-2.5 ring-inset"
        >
          <CEb_ market="oai" title="OAI Perp" tag="Hyperliquid HIP-3 (io)" />
          <dl className="-mx-1 grid grid-cols-2 gap-2 text-widget-caption">
            <div className={e}>
              <dt className="text-text-tertiary">Open Interest</dt>
              <dd className={cn(a, "text-text-primary")}>$5.76M</dd>
            </div>
            <div className={e}>
              <dt className="text-text-tertiary">Funding Rate</dt>
              <dd
                className={cn(a, "mb-0.5")}
                style={{
                  color: "var(--color-graphs-line-green)",
                }}
              >
                +0.00135689%
              </dd>
            </div>
            <div className={e}>
              <dt className="text-text-tertiary">Mark / Index Price</dt>
              <dd className={cn(a, "text-text-primary")}>
                $1,647.00<span className="text-text-tertiary">/</span>$1,647.00
              </dd>
            </div>
            <div className={e}>
              <dt className="text-text-tertiary">Basis</dt>
              <dd className={cn(a, "text-text-secondary")}>
                $0.00<span className="text-widget-caption">(0.00%)</span>
              </dd>
            </div>
          </dl>
          <div className="flex flex-1 flex-col gap-3">
            <div className="relative pt-2">
              <CEN_
                className="pr-20"
                tabs={[
                  {
                    label: "Line",
                    icon: <ChartSquare weight="Filled" />,
                  },
                  {
                    label: "Candles",
                    icon: <Candle weight="Filled" />,
                  },
                ]}
              />
              <span className="absolute top-0 right-0 inline-flex h-7 items-center justify-center gap-1.5 rounded-md bg-surface-tertiary/60 px-2 text-xs font-medium text-text-secondary opacity-50">
                <RotateLeft aria-hidden={true} className="size-3" />
                Reset
              </span>
            </div>
            <div className="flex flex-1 flex-col">
              <ChartPanel
                className="flex flex-1 flex-col pb-2"
                header={
                  <HeroStat>
                    <span className={ei}>1,647</span>
                  </HeroStat>
                }
                action={<CEw_ ranges={["1D", "1W", "1M", "ALL"]} />}
              >
                <div className="relative h-[230px]">
                  <div className="absolute inset-0 pt-2">
                    <X market="hyperliquid" width={520} height={230} />
                  </div>
                </div>
              </ChartPanel>
              <p className="mt-1.5 truncate text-widget-caption text-text-tertiary">
                Trade price history
              </p>
            </div>
          </div>
        </ResearchCard>
      );
    },
    tsla: function () {
      return (
        <ResearchCard stack={true} className={ek}>
          <CEb_ market="tsla" title="TSLA" />
          <ChartPanel
            header={
              <div className="flex items-center gap-2 [&_[data-widget-stat]>span]:flex [&_[data-widget-stat]>span]:h-9 [&_[data-widget-stat]>span]:items-center [&_[data-widget-stat]>span]:leading-none">
                <HeroStat>
                  <span className="inline-flex items-baseline">
                    <span className={ei}>$378</span>
                    <span className={cn(ei, "text-[0.85em] opacity-55")}>
                      .73
                    </span>
                  </span>
                </HeroStat>
                <span className="text-widget-body">
                  <span className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[color-mix(in_oklab,currentColor_16%,transparent)] px-2 py-[3px] font-sans text-[13px] leading-none font-semibold whitespace-nowrap text-text-accent-green">
                    +$11.78
                    <span className="ml-1">
                      (<span className={ei}>+3.21%</span>)
                    </span>
                  </span>
                </span>
              </div>
            }
            action={<CEw_ ranges={["1D", "1W", "1M", "ALL"]} />}
          >
            <div className="pt-2">
              <X market="robinhood" width={528} height={200} />
            </div>
          </ChartPanel>
          <StatTiles
            stats={[
              {
                label: "MCAP",
                value: "$1.49T",
              },
              {
                label: "Volume 24h",
                value: "$15.90B",
              },
            ]}
          />
        </ResearchCard>
      );
    },
  },
  eS = {
    src: "/site/quick-trade/tsla-equity.webp",
    width: 100,
    height: 100,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL:
      "data:image/webp;base64,UklGRt4AAABXRUJQVlA4TNEAAAAvB8ABAM1VICICHghACgMAAIDjAQDBIxgAAAAAAAAAABEAAAAAAACABwAAAAAAgAQ2gD0ANPLsogAA8EBAjBAAAADO/57XgwH8AIUpAAAAAAAADAAAAAAAAACAzwMAAACAAAAAIAwGABgeSEsMAgAAwPm/vwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADULvL6XuCQknL5x5STAlBjZd+6/vp+ZV+NAXTN/PnEkMyPawCj87n21O5eLTpg/a1uugVs93WeM2CbhzkACwA=",
  };
let eB = Date.UTC(2026, 9, 6, 11, 40),
  eI = [
    {
      prompt: "Buy $10 of the Rams beating the Bills",
      offer: "Predict the Rams beating the Bills with $10",
      market: "rams",
      receipt: {
        kind: "prediction",
        imageUrl: er.rams.src,
        question: "Buffalo Bills vs. Los Angeles Rams",
        shares: "16.34",
        outcome: "RAMS",
        probability: "59.5%",
        outcomeColor: "#003594",
        cost: "$9.99",
      },
    },
    {
      prompt: "Long $10 of OpenAI with 5x leverage.",
      offer: "Long OAI with $10 at 5x",
      market: "oai",
      receipt: {
        kind: "perp",
        verb: "Long",
        venue: "Hyperliquid",
        size: "0.028",
        asset: {
          symbol: "OAI",
          logoUrl: er.oai.src,
        },
        leverage: "5",
        value: "$46.12",
      },
    },
    {
      prompt: "Buy $50 of Tesla",
      offer: "Buy $50 of TSLA",
      market: "tsla",
      receipt: {
        kind: "perp",
        verb: "Buy",
        venue: "Robinhood",
        size: "0.131",
        asset: {
          symbol: "TSLA",
          logoUrl: eS.src,
        },
        value: "$50.00",
      },
    },
  ],
  eH = [0.45, 0, 0.2, 1],
  CER_ = memo(function ({ market, amountCycle }) {
    let CS_ = eM[market];
    return (
      <div className="relative mx-auto w-full max-w-[1040px]">
        <div className="grid grid-cols-[460px_minmax(0,1fr)] items-center gap-4">
          <CEg_ market={market} cycle={amountCycle} />
          <div data-quick-trade-panel="chart" className="flex w-full min-w-0">
            <CS_ />
          </div>
        </div>
      </div>
    );
  });
function CEq_({ active }) {
  let l = usePrefersReducedMotion(),
    L = useMotionValue(0),
    c = useMotionValue(1),
    [u, g] = useState(false),
    C = useRef(null),
    j = (function (e, t) {
      if ("function" == typeof e) {
        let t;
        collectMotionValues.current = [];
        e();
        t = o(collectMotionValues.current, e);
        collectMotionValues.current = undefined;
        return t;
      }
      let a =
        "function" == typeof t
          ? t
          : (function (...e) {
              let t = !Array.isArray(e[0]),
                a = t ? 0 : -1,
                s = e[0 + a],
                r = e[1 + a],
                i = e[2 + a],
                n = e[3 + a],
                l = interpolate(r, i, n);
              return t ? l(s) : l;
            })(t, undefined, undefined);
      return Array.isArray(e) ? m(e, a) : m([e], ([e]) => a(e));
    })(L, (e) => -e),
    v = useRef(false),
    b = useRef(false),
    N = useRef(null),
    w = useCallback(
      (e, t = -1) => {
        if (!v.current) {
          if (l) return void e();
          v.current = true;
          C.current = animate(c, 0, {
            duration: 0.22,
            ease: "easeIn",
          });
          N.current = animate(L, 28 * t, {
            duration: 0.24,
            ease: "easeIn",
            onComplete: () => {
              c.set(0);
              L.set(-(28 * t));
              flushSync(() => {
                e();
                g(true);
              });
            },
          });
        }
      },
      [l, L, c],
    );
  useEffect(
    () => () => {
      N.current?.stop();
      C.current?.stop();
    },
    [],
  );
  let [k, M] = useState(0),
    [z, B] = useState(-1),
    I = eI[k],
    [H, R] = useState(false),
    [q, O] = useState(0),
    [V, E] = useState(0),
    [P, D] = useState(false),
    [F, T] = useState({
      width: 700,
      height: 480,
    }),
    [Z, Q] = useState(100),
    U = useRef(0),
    $ = useRef(null),
    _ = useRef(false),
    [W, X] = useState(false),
    [G, K] = useState(0);
  useEffect(() => {
    if (!W) return void K(0);
    let e = window.setTimeout(() => K(1), 600 * !l);
    return () => window.clearTimeout(e);
  }, [W, l]);
  let [Y, J] = useState("together"),
    [ee, et] = useState([]),
    [ea, es] = useState(eB),
    ei = useRef(null);
  useEffect(() => {
    if (!active || !u) return;
    let t = animate(c, 1, {
        duration: 0.32,
        ease: "easeOut",
      }),
      a = animate(L, 0, {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          v.current = false;
          g(false);
        },
      });
    return () => {
      t.stop();
      a.stop();
    };
  }, [active, u, c, L]);
  let en = useRef(0),
    [el, eL] = useState({
      x: 230,
      y: 450,
    });
  useLayoutEffect(() => {
    let t = ei.current,
      a = t?.querySelector("[data-quick-trade-submit]");
    if (!W || !t || !a || !active) return;
    let s = () => {
        let e = a.getBoundingClientRect(),
          s = t.getBoundingClientRect(),
          r = s.width / 1040;
        if (r <= 0) return;
        let i = Math.round((e.left + e.width / 2 - s.left) / r),
          n = Math.round((e.top + e.height / 2 - s.top) / r);
        eL((e) =>
          e.x === i && e.y === n
            ? e
            : {
                x: i,
                y: n,
              },
        );
      },
      r = new ResizeObserver(() => requestAnimationFrame(s));
    r.observe(t);
    s();
    return () => r.disconnect();
  }, [W, k, active]);
  useEffect(() => {
    if (!W) {
      en.current = 0;
      b.current = false;
      B(-1);
      J("together");
      return;
    }
    if (l || !active || P) return;
    let t = performance.now(),
      a = window.setInterval(() => {
        let e = performance.now();
        if (
          (document.hidden || v.current || (en.current += e - t),
          (t = e),
          v.current)
        )
          return;
        let a = en.current;
        a >= 1950 && !b.current
          ? ((b.current = true), J("depart"), w(() => J("receipt")))
          : b.current || J(a < 900 ? "together" : a < 1600 ? "buy" : "press");
        let s = k === eI.length - 1;
        if (s && b.current) {
          let e = Math.floor((a - 1950 - 300) / 550);
          B(e >= 0 && e < eI.length ? e : -1);
        }
        a >= (s ? 4250 : 2830) && D(true);
      }, 50);
    return () => window.clearInterval(a);
  }, [W, l, active, P, w, k]);
  useEffect(() => {
    if ("receipt" !== Y) return;
    let e = eB + performance.now();
    et((t) =>
      t.some((e) => e.index === k)
        ? t
        : [
            ...t,
            {
              index: k,
              at: e,
            },
          ],
    );
    let t = () => es(eB + performance.now());
    t();
    let a = window.setInterval(t, 1e3);
    return () => window.clearInterval(a);
  }, [Y, k]);
  let [ec, eo] = useState("idle");
  useLayoutEffect(() => {
    let e = () =>
      T({
        width: innerWidth,
        height: innerHeight,
      });
    e();
    addEventListener("resize", e);
    return () => removeEventListener("resize", e);
  }, []);
  useEffect(() => {
    active && R(true);
  }, [active]);
  let ed = useCallback(() => {
    _.current || ((_.current = true), l ? X(true) : eo("press"));
  }, [l]);
  useEffect(() => {
    if ("press" === ec && active) {
      var t, a;
      let e, s;
      t = () => !v.current && !document.hidden;
      a = () => {
        eo("depart");
        w(() => {
          eo("collapse");
          X(true);
        });
      };
      s = setTimeout(
        (e = () => {
          if (!t()) {
            s = setTimeout(e, 50);
            return;
          }
          a();
        }),
        350,
      );
      return () => clearTimeout(s);
    }
  }, [ec, w, active]);
  useEffect(() => {
    if (!active || l || q >= 3200) return;
    let t = performance.now(),
      a = window.setInterval(() => {
        let e = performance.now();
        document.hidden || v.current || (U.current += (e - t) * 1.25);
        t = e;
        O([3200, 2900, 2250, 1700, 350, 0].find((e) => U.current >= e) ?? 0);
      }, 50);
    return () => window.clearInterval(a);
  }, [active, l, q]);
  useEffect(() => {
    active && (q >= 2900 || l) && !_.current && ed();
  }, [q, l, active, ed]);
  useEffect(() => {
    if (!P || !active) return;
    let t = () =>
      !v.current &&
      (w(() => {
        D(false);
        U.current = 0;
        en.current = 0;
        _.current = false;
        X(false);
        J("together");
        k === eI.length - 1 ? (M(0), et([])) : M((e) => e + 1);
        eo("idle");
        O(0);
        E((e) => e + 1);
      }, 1),
      true);
    if (t()) return;
    let a = window.setInterval(() => {
      t() && window.clearInterval(a);
    }, 50);
    return () => window.clearInterval(a);
  }, [P, active, k, w]);
  let ex = q < 350 ? "" : I.prompt,
    em = q >= 1700 && !W;
  useLayoutEffect(() => {
    let e = $.current;
    if (!e) return;
    let t = () => Q(e.offsetHeight),
      a = new ResizeObserver(t);
    a.observe(e);
    t();
    return () => a.disconnect();
  }, [V]);
  let eh = Math.min(540, F.width - (F.width >= 768 ? 48 : 32)),
    eu = Math.min((F.width - 32) / 1040, (F.height - 32) / 540, 1),
    ep = 0.92 * eu,
    ef = (F.height - 540 * ep) / 2,
    eA = "depart" === Y,
    ey = "buy" === Y || "press" === Y || eA,
    eg = Math.min(1.85 * eu, (F.width - 48) / 460);
  return (
    <div
      className="relative h-dvh w-full overflow-hidden bg-surface-background text-text-primary"
      data-animation-active={active}
      data-demo-trade={I.market}
      data-quick-trade-preview={true}
      data-preview-selection={ec}
      data-demo-phase={
        P
          ? "closing"
          : W
            ? "trade"
            : em
              ? "suggestion"
              : q < 350
                ? "intro"
                : "prompt"
      }
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-xl"
        data-quick-trade-stage={true}
        style={{
          visibility: H ? "visible" : "hidden",
          y: L,
          opacity: c,
        }}
      >
        <div
          data-quick-trade-scene={true}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: F.width,
            height: F.height,
          }}
        >
          <motion.div
            className="absolute left-1/2 z-elevated origin-top"
            data-quick-trade-composer={true}
            style={{
              width: eh,
              visibility: W ? "hidden" : "inherit",
            }}
            inert={W}
            initial={false}
            animate={{
              x: "-50%",
              y: Math.max(16, (F.height - Z - 200) / 2),
            }}
            transition={{
              duration: 0,
            }}
          >
            <motion.div
              key={V}
              ref={$}
              initial={
                !l && {
                  scaleX: 0.68,
                  scaleY: 0.82,
                  opacity: 0,
                }
              }
              animate={{
                scaleX: H ? 1 : 0.68,
                scaleY: H ? 1 : 0.82,
                opacity: +!!H,
              }}
              transition={{
                duration: 0.65 * !l,
                ease: [0.22, 1, 0.36, 1],
                opacity: {
                  duration: 0.18 * !l,
                },
              }}
              style={{
                transformOrigin: "center",
              }}
            >
              <SiteComposer>
                <SiteComposer.Row className="gap-y-1.5">
                  <SiteComposer.Input className="relative order-1 basis-full pl-0">
                    <p
                      aria-label="Quick Trade prompt"
                      className="flex min-h-6 flex-wrap gap-x-[0.28em] px-3 py-2 text-base leading-relaxed"
                    >
                      {I.prompt.split(" ").map((e, a) => (
                        <span key={a} className="inline-flex overflow-hidden">
                          <motion.span
                            initial={{
                              y: "110%",
                            }}
                            animate={{
                              y: ex ? 0 : "110%",
                            }}
                            transition={{
                              duration: 0.8 * !l,
                              delay: l ? 0 : 0.055 * a,
                              ease: eH,
                            }}
                          >
                            {e}
                          </motion.span>
                        </span>
                      ))}
                    </p>
                  </SiteComposer.Input>
                  <SiteComposer.Trailing className="order-3">
                    <SiteComposer.IconButton
                      tone="secondary"
                      aria-label="Microphone"
                      disabled={true}
                    >
                      <Microphone className="size-5" />
                    </SiteComposer.IconButton>
                    <motion.div
                      initial={
                        !l && {
                          scale: 0,
                        }
                      }
                      animate={{
                        scale: +!!H,
                      }}
                      transition={{
                        duration: 0.4 * !l,
                        delay: 0.15 * !l,
                        ease: eH,
                      }}
                    >
                      <SiteComposer.IconButton
                        aria-label="Quick Trade"
                        onClick={ed}
                        tone="primary"
                      >
                        <Send className="size-5" />
                      </SiteComposer.IconButton>
                    </motion.div>
                  </SiteComposer.Trailing>
                </SiteComposer.Row>
              </SiteComposer>
            </motion.div>
            {em ? (
              <S offer={I.offer} icon={er[I.market]} highlighted={q >= 2250} />
            ) : null}
          </motion.div>
          <motion.div
            ref={ei}
            className="absolute top-0 left-1/2 origin-top-left"
            data-camera-shot={Y}
            style={{
              width: 1040,
              opacity: W && "receipt" !== Y ? 1 : 0,
            }}
            aria-hidden={!W || "receipt" === Y}
            inert={!W || "receipt" === Y}
            initial={false}
            animate={{
              x: ey ? -el.x * eg : -520 * ep,
              y: ey ? 0.55 * F.height - el.y * eg : ef,
              scale: ey ? eg : ep,
            }}
            transition={{
              duration: l ? 0 : 0.7 * !!ey,
              ease: eH,
            }}
          >
            <CER_ key={k} market={I.market} amountCycle={G} />
          </motion.div>
          {W && "receipt" === Y && ee.length > 0 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center overflow-hidden px-5 py-6"
              aria-label="Completed trades"
              style={{
                y: P ? 0 : j,
              }}
            >
              <div className="mx-auto flex w-full max-w-[560px] flex-col gap-4">
                {ee.map(({ index, at }) => (
                  <motion.div
                    key={index}
                    layout="position"
                    initial={
                      index === k &&
                      !l && {
                        y: 96,
                        opacity: 0,
                      }
                    }
                    animate={{
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      layout: {
                        duration: 0.45 * !l,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      y: {
                        duration: 0.6 * !l,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: {
                        duration: 0.18 * !l,
                      },
                    }}
                    className="shrink-0"
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        y: l || z !== index ? 0 : -5,
                        scale: l || z !== index ? 1 : 1.012,
                      }}
                      transition={{
                        type: "spring",
                        duration: 0.42 * !l,
                        bounce: 0.2,
                      }}
                    >
                      <SiteTransactionChip
                        data={{
                          ...eI[index].receipt,
                          id: `trade-${index}`,
                          at,
                        }}
                        now={ea}
                        className="demo-transaction-chip"
                        selected={z === index}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
      <motion.button
        type="button"
        className="absolute right-3 bottom-3 z-elevated-2 flex items-center gap-1.5 rounded-md border-[2.5px] border-border-secondary bg-surface-background px-2.5 py-1.5 text-xs text-text-secondary shadow-sm"
        style={{
          visibility: W ? "visible" : "hidden",
        }}
        initial={false}
        animate={{
          y: 72 * !W,
        }}
        transition={{
          duration: 0.25 * !l,
          ease: eH,
        }}
        aria-hidden={!W}
        tabIndex={W ? 0 : -1}
        onClick={() => {
          N.current?.stop();
          N.current = null;
          C.current?.stop();
          g(false);
          c.set(1);
          v.current = false;
          b.current = false;
          L.set(0);
          U.current = 0;
          en.current = 0;
          _.current = false;
          D(false);
          X(false);
          J("together");
          et([]);
          M(0);
          eo("idle");
          O(0);
          E((e) => e + 1);
        }}
      >
        <RotateCcw className="size-3" aria-hidden="true" />
        Replay
      </motion.button>
    </div>
  );
}
export function QuickTradeDemo() {
  let [e, s] = useState(false);
  useEffect(() => {
    let e = (e) => {
        e.origin === location.origin &&
          e.source === parent &&
          (e.data?.type === "quick-trade-ping" &&
            parent.postMessage(
              {
                type: "quick-trade-ready",
              },
              location.origin,
            ),
          e.data?.type === "quick-trade-visibility" &&
            s(true === e.data.visible));
      },
      t = () => {
        parent === window && s(!document.hidden);
      };
    addEventListener("message", e);
    document.addEventListener("visibilitychange", t);
    parent.postMessage(
      {
        type: "quick-trade-ready",
      },
      location.origin,
    );
    t();
    return () => {
      removeEventListener("message", e);
      document.removeEventListener("visibilitychange", t);
    };
  }, []);
  return <CEq_ active={e} />;
}
