"use client";
/**
 * Notifications and Quick trade panel demos.
 */
import {
  Activity,
  ChartCandlestick,
  Check,
  ChevronDown,
  Lightbulb,
  Loader2,
  RotateCcw,
  Search,
  X as XIcon,
} from "lucide-react";
import { AngleDown, Bell, Eye, Microphone, Send } from "@/app/components/icons";
import { RemoteLogo, TokenLogo } from "@/app/components/ui/logos";
import { cn } from "@/app/components/lib/cn";
import {
  createElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePrefersReducedMotion } from "@/app/components/lib/media";
import { motion } from "motion/react";
import { tv } from "tailwind-variants";
import { Popover } from "@/app/components/ui/popover";
import { ArrowMarker, DotMarker } from "@/app/components/graph/kit";
import { ChartPanel } from "@/app/components/ui/chart-panel";
import { Tag } from "@/app/components/ui/tag";
import { MiniChart } from "@/app/components/ui/mini-chart";
import { usePreviewVisible } from "@/app/components/lib/preview-visible";
import { SiteComposer } from "@/app/components/ui/composer";
import { AnimatedLogoMark } from "@/app/components/ui/animated-logo";
import { Button } from "@/app/components/ui/button";
import * as Kit from "@/app/components/graph/kit";

let g =
  "https://polymarket-upload.s3.us-east-2.amazonaws.com/ballon-dor-winner-2025-vTCj-1ZkJzga.jpg";
function CB_({ src, alt }) {
  return (
    <RemoteLogo
      src={src}
      name={alt}
      decorative={true}
      shape="bare"
      className="size-4 shrink-0 rounded-[30%] [&>img]:object-cover"
    />
  );
}
function C({ title, createdAt, age, wide = false, onDismiss, children }) {
  return (
    <article
      className={cn(
        "flex gap-1 rounded-xl bg-surface-alert p-3 pt-2",
        !wide && "pb-2",
      )}
    >
      <div className="flex h-7 w-5 shrink-0 items-center justify-start text-text-tertiary">
        <Bell
          className="size-4 opacity-45"
          weight="Filled"
          aria-hidden="true"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex min-h-7 items-center justify-between gap-3">
          <p className="min-w-0 text-[15px] leading-5 font-medium break-words text-text-primary">
            {title}
          </p>
          <button
            type="button"
            aria-label={`Dismiss ${title}`}
            title="Dismiss"
            onClick={onDismiss}
            className="-my-1 -mr-1 shrink-0 rounded-md p-1 text-text-tertiary transition-[color,background-color,scale] hover:bg-surface-secondary hover:text-text-primary motion-safe:active:scale-90 motion-reduce:transition-none"
          >
            <XIcon size={17} aria-hidden="true" />
          </button>
        </div>
        <div className={cn(wide && "-mr-1 -mb-1 -ml-7")}>
          {children}
          <div
            className={cn(
              "mt-3 flex items-center justify-between gap-3 border-t border-dashed border-border-secondary pt-2",
              !wide && "-mr-1 -ml-7",
            )}
          >
            <time
              dateTime={createdAt}
              className="mr-auto pl-2 text-xs whitespace-nowrap text-text-tertiary"
            >
              {age}
              {" ago"}
            </time>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-md bg-surface-tertiary/60 px-2 py-1 text-xs font-medium whitespace-nowrap text-text-secondary transition-colors hover:bg-[color-mix(in_srgb,var(--color-surface-tertiary)_65%,var(--color-surface-tertiary-hovered))] focus-visible:outline focus-visible:outline-2"
            >
              <Eye
                weight="Filled"
                className="size-3.5 shrink-0 opacity-60"
                aria-hidden="true"
              />
              See more
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
function CW_({ title, lead, assets = {} }) {
  return (
    <p className="mt-0.5 text-sm leading-6 text-text-secondary">
      {lead ? (
        <span className="mr-1 inline-flex items-center rounded-md bg-surface-tertiary/60 p-0.5 align-middle">
          {lead}
        </span>
      ) : null}
      {title
        .split(
          /(\b[A-Za-z][A-Za-z0-9.-]*\b|\b\d+[A-Za-z][A-Za-z0-9.-]*\b|[+-]?\d[\d,]*(?:\.\d+)?%?)/,
        )
        .map((e, r) =>
          assets[e] ? (
            <span
              key={r}
              className="inline-flex items-center gap-1 rounded-md bg-surface-tertiary/60 px-1.5 py-0 align-[-3px] leading-5 font-medium text-text-primary"
            >
              {assets[e]}
              <span>{e}</span>
            </span>
          ) : /^[+-]?\d/.test(e) ? (
            <strong key={r} className="font-semibold text-text-primary">
              {e}
            </strong>
          ) : (
            e
          ),
        )}
    </p>
  );
}
let L = Date.parse("2026-10-06T00:44:35Z"),
  j = (e) => <TokenLogo symbol={e} className="size-4 shrink-0" />,
  A = [
    {
      label: "Polymarket alert",
      age: 7,
      body: (
        <CW_
          title="Lamine Yamal’s Ballon d’Or odds went above 65%"
          lead={<CB_ src={g} alt="Ballon d’Or market" />}
        />
      ),
    },
    {
      label: "Twitter alert",
      age: 60,
      wide: true,
      body: createElement(
        function ({ name, image, text, url }) {
          let [o, l] = useState(null),
            [s, c] = useState(false),
            [u, d] = useState(false);
          useLayoutEffect(() => {
            if (null === o) return;
            let e = () => c(o.scrollHeight > o.clientHeight + 1);
            e();
            let t = new ResizeObserver(e);
            t.observe(o);
            return () => t.disconnect();
          }, [o]);
          let f =
            "w-fit text-[13px] leading-5 font-medium text-data-blue transition-colors hover:text-text-primary";
          return (
            <div className="mt-1 flex min-w-0 flex-col gap-1 rounded-md bg-surface-tertiary/60 p-2 text-xs leading-5 text-text-tertiary">
              <div className="flex min-w-0 items-center gap-2 px-0.5">
                <RemoteLogo
                  src={image}
                  name={name}
                  decorative={true}
                  size="lg"
                  shape="bare"
                  className="rounded-[9px] text-[22px] [&>img]:object-cover"
                />
                <span className="truncate text-xs leading-4 font-medium text-text-secondary">
                  {name}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 px-0.5">
                <div className="relative">
                  <p
                    ref={l}
                    className={cn(
                      "overflow-hidden text-[13px] leading-5 break-words whitespace-pre-line text-text-secondary",
                      !u && "max-h-10",
                      s &&
                        !u &&
                        "scroll-fade hide-scrollbar [--scroll-fade:20px]",
                    )}
                  >
                    {text}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {s || u ? (
                    <button
                      type="button"
                      aria-expanded={u}
                      onClick={() => d((e) => !e)}
                      className={cn(f, "cursor-pointer")}
                    >
                      {u ? "Read less" : "Read more"}
                    </button>
                  ) : null}
                  <a className={f}>Read article</a>
                </div>
              </div>
            </div>
          );
        },
        {
          name: "The Associated Press",
          image:
            "https://pbs.twimg.com/profile_images/1736863672029310976/gzIskvxa_200x200.jpg",
          text: "Judge says Pentagon’s measures against Anthropic were ‘illegal and baseless’",
          url: "https://apnews.com/article/f15e3c30186385e73e72bee82d85b05c",
        },
      ),
    },
    {
      label: "Stock alert",
      age: 120,
      body: <CW_ title="Tesla rose more than 2%" />,
    },
    {
      label: "BTC/ETH alert",
      age: 180,
      body: (
        <CW_
          title="BTC/ETH ratio is above 31.5"
          assets={{
            BTC: j("BTC"),
            ETH: j("ETH"),
          }}
        />
      ),
    },
  ];
function CK_({ onEntered, onReady, closing = false, onClosed }) {
  let s = usePrefersReducedMotion(),
    [c, u] = useState([]);
  return (
    <motion.aside
      aria-label="Notification inbox"
      className="absolute inset-0 flex flex-col overflow-y-auto bg-surface-background p-4 md:p-6"
      initial={
        !s && {
          y: "100%",
          clipPath: "inset(0% 0% 0% 0%)",
        }
      }
      animate={{
        y: 0,
        clipPath: closing ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)",
      }}
      transition={{
        duration: 0.85 * !s,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={closing ? onClosed : onEntered}
    >
      <div className="mx-auto my-auto w-full max-w-[480px] shrink-0">
        <h3 className="mb-3 text-sm text-text-tertiary">Inbox</h3>
        <div className="flex flex-col gap-3">
          {A.map((e, r) =>
            c.includes(r) ? null : (
              <motion.div
                key={e.label}
                className="shrink-0"
                onAnimationComplete={r === A.length - 1 ? onReady : undefined}
                initial={
                  !s && {
                    y: 48,
                    clipPath: "inset(0 0 100% 0)",
                  }
                }
                animate={{
                  y: 0,
                  clipPath: "inset(0 0 0% 0)",
                }}
                transition={{
                  duration: 0.55 * !s,
                  delay: s ? 0 : 0.35 + 0.2 * r,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <C
                  title={e.label}
                  createdAt={new Date(L - 1e3 * e.age).toISOString()}
                  age={(function (e) {
                    let t = Math.max(0, Math.floor(e / 1e3));
                    if (t < 60) return `${t}s`;
                    let r = Math.floor(t / 60);
                    if (r < 60) return `${r}m`;
                    let n = Math.floor(r / 60);
                    return n < 24 ? `${n}h` : `${Math.floor(n / 24)}d`;
                  })(1e3 * e.age)}
                  wide={e.wide}
                  onDismiss={() => u((e) => [...e, r])}
                >
                  {e.body}
                </C>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </motion.aside>
  );
}
let T =
  "absolute inset-0 flex items-center justify-center transition-opacity duration-200 ease-in-out motion-reduce:transition-none";
function P({ steps, done, leading, className }) {
  let [o, l] = useState(false);
  return done ? (
    <div
      className={cn("flex w-full flex-col gap-2", className)}
      aria-live="off"
    >
      <button
        type="button"
        className="flex w-fit items-center gap-2 text-left text-sm leading-5 text-text-tertiary opacity-80"
        onClick={() => l((e) => !e)}
        aria-expanded={o}
      >
        <span className="flex size-5 shrink-0 items-center justify-center">
          <Check className="size-4" aria-hidden="true" />
        </span>
        <span>Worked on this request</span>
        <ChevronDown
          className={cn(
            "mt-0.5 ml-1 size-4 shrink-0 transition-transform duration-200",
            o && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <div
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out data-[expanded]:grid-rows-[1fr] motion-reduce:transition-none"
        data-expanded={o ? "" : undefined}
        aria-hidden={!o}
        inert={!o}
      >
        <div className="min-h-0 overflow-hidden">
          <C_ steps={steps} className="pt-1" />
        </div>
      </div>
    </div>
  ) : (
    <div
      className={cn("flex w-full flex-col gap-2", className)}
      aria-live="polite"
    >
      <C_ steps={steps} leading={leading} />
    </div>
  );
}
function C_({ steps, leading, className }) {
  return (
    <ol className={cn("flex flex-col gap-1.5", className)}>
      {steps.map((n, a) => (
        <li key={n.label} className="relative min-w-0">
          {a < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-5 -bottom-1.5 left-[9px] border-l border-border-primary"
            />
          ) : null}
          <div className="grid min-w-0 grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-2">
            <span className="relative z-elevated flex h-5 items-center justify-center text-text-tertiary">
              {0 === a && leading ? (
                leading
              ) : (
                <>
                  <span
                    className={cn(T, n.running ? "opacity-100" : "opacity-0")}
                  >
                    <Loader2
                      className="size-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className={cn(T, n.running ? "opacity-0" : "opacity-100")}
                  >
                    {n.icon}
                  </span>
                </>
              )}
            </span>
            <span className="min-w-0 text-left text-sm leading-5 wrap-anywhere text-text-tertiary">
              {n.label}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
let D = tv({
  slots: {
    base: [
      "group/checkbox",
      "flex",
      "size-4",
      "shrink-0",
      "items-center",
      "justify-center",
      "overflow-hidden",
      "rounded-[5px]",
      "border",
      "border-text-tertiary/50",
      "transition-colors",
      "duration-300",
      "ease-out",
      "motion-reduce:transition-none",
      "data-checked:border-text-primary",
      "data-checked:bg-text-primary",
      "data-disabled:cursor-not-allowed",
      "data-disabled:opacity-50",
    ],
    indicator: [
      "flex",
      "size-4",
      "shrink-0",
      "items-center",
      "justify-center",
      "-translate-x-2",
      "scale-75",
      "transition-transform",
      "duration-300",
      "ease-out",
      "motion-reduce:transition-none",
      "group-data-checked/checkbox:translate-x-0",
      "group-data-checked/checkbox:scale-100",
    ],
    glyph: [
      "size-3",
      "text-surface-secondary",
      "opacity-0",
      "transition-opacity",
      "duration-300",
      "motion-reduce:transition-none",
      "group-data-checked/checkbox:opacity-100",
    ],
  },
});
function B({ checked, className, ...n }) {
  let a = D();
  return (
    <span
      aria-hidden={true}
      {...n}
      data-checked={checked ? "" : undefined}
      className={a.base({
        className,
      })}
    >
      <span className={a.indicator()}>
        <Check className={a.glyph()} strokeWidth={3} />
      </span>
    </span>
  );
}
function U({ title, frequency, action, children }) {
  return (
    <div className="relative flex w-full min-w-0 flex-col gap-3 rounded-xl bg-surface-alert p-3">
      <div className="flex items-center gap-2">
        <Bell
          className="size-4 shrink-0 text-icon-secondary"
          weight="Filled"
          aria-hidden="true"
        />
        <span className="min-w-0 text-[15px] leading-5 font-medium break-words">
          {title}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="w-full border-t-2 border-dotted border-border-secondary"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="shrink-0">{frequency}</div>
        {action}
      </div>
      {children}
    </div>
  );
}
let Z = [
  ["once", "Once", " You’ll be notified once."],
  [
    "each_time",
    "Every time",
    " You’ll be notified each time it becomes met again.",
  ],
  [
    "custom",
    "Up to 4 times",
    " You’ll be notified on new matches, up to 4 times in total.",
  ],
];
function CQ_({ value, onChange }) {
  let a = useId(),
    [, i, o] = Z.find(([t]) => t === value) ?? Z[0];
  return (
    <Popover>
      <Popover.Trigger
        className="inline-flex items-center gap-1.5 rounded-lg bg-surface-tertiary/70 px-2 py-1.5 text-xs font-medium text-text-primary transition-colors duration-300 ease-out hover:bg-surface-tertiary/85 motion-reduce:transition-none"
        aria-label={`Notification frequency: ${i}`}
      >
        {i}
        <AngleDown className="size-4 text-text-tertiary" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Popup
        align="start"
        sideOffset={6}
        padding="none"
        radius="xl"
        className="w-64 p-2"
      >
        <fieldset className="flex flex-col gap-1">
          <legend className="sr-only">Notification frequency</legend>
          {Z.map(([r, i]) => (
            <label
              key={r}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-surface-tertiary",
                value === r && "bg-surface-tertiary",
              )}
            >
              <input
                className="peer sr-only"
                type="radio"
                name={a}
                checked={value === r}
                onChange={() => onChange(r)}
              />
              <B
                checked={value === r}
                className="peer-focus-visible:ring-2 peer-focus-visible:ring-text-primary peer-focus-visible:ring-offset-2"
              />
              {"custom" === r ? "Custom amount" : i}
            </label>
          ))}
        </fieldset>
        <p className="mt-2 border-t border-current/10 px-2 pt-2 pb-1 text-xs leading-5 text-text-tertiary">
          Choose how often you’re notified when this alert is met.{o}
        </p>
      </Popover.Popup>
    </Popover>
  );
}
let G =
  "color-mix(in srgb, var(--color-text-quaternary) 65%, var(--color-surface-background))";
function Y() {
  let e = usePrefersReducedMotion(),
    [i, o] = useState(null),
    [l, s] = useState(0);
  useLayoutEffect(() => {
    if (null === i) return;
    let e = () => s(i.clientWidth);
    e();
    let t = new ResizeObserver(e);
    t.observe(i);
    return () => t.disconnect();
  }, [i]);
  let c = (t, r) => ({
      duration: e ? 0 : t,
      delay: e ? 0 : r,
      ease: "easeOut",
    }),
    u = !e && {
      opacity: 0,
      y: 18,
      scale: 0.97,
    },
    d = useId();
  return (
    <div ref={o} className="relative mx-auto w-full max-w-xl min-w-0">
      {l > 0 ? (
        <>
          <motion.div
            initial={u}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={c(0.4, 0.16)}
          >
            <Kit.SignalCard
              width={l}
              tint="bg-data-periwinkle"
              ink="text-data-periwinkle"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex flex-wrap gap-2">
                  <Kit.Question>
                    <CB_ src={g} alt="Ballon d’Or market" />
                    Lamine Yamal · Ballon d'Or odds (%)
                  </Kit.Question>
                  <span className="mr-1 ml-auto" />
                </div>
                <Q />
              </div>
            </Kit.SignalCard>
          </motion.div>
          <motion.svg
            aria-hidden="true"
            width={l}
            height={32}
            className="relative z-elevated block overflow-visible"
            initial={
              !e && {
                opacity: 0,
                y: 8,
              }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={c(0.35, 0.3)}
          >
            <defs>
              <ArrowMarker id={`${d}-arrow`} color={G} />
              <DotMarker id={`${d}-dot`} color={G} />
            </defs>
            <path
              d={`M ${l / 2} 0 V 30`}
              fill="none"
              stroke={G}
              strokeWidth={2}
              strokeDasharray="4 4"
              className={"site-notifications__edge"}
              markerStart={`url(#${d}-dot)`}
              markerEnd={`url(#${d}-arrow)`}
            />
          </motion.svg>
          <motion.div
            initial={u}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={c(0.4, 0.38)}
          >
            <Kit.TriggerCard
              width={l}
              met={false}
              collapsed={true}
              fold={false}
            >
              <Kit.Test>
                <Kit.W>{"If odds "}</Kit.W>
                <Kit.Reading tone="signal">44</Kit.Reading>
                <Kit.W> </Kit.W>
                <Kit.Compare sign=">" />
                <Kit.W> </Kit.W>
                <Kit.Chip tone="plain">65</Kit.Chip>
              </Kit.Test>
            </Kit.TriggerCard>
          </motion.div>
        </>
      ) : null}
    </div>
  );
}
let X = {
  y: 135,
  dy: "0.71em",
  fontSize: 11,
  fill: "var(--color-icon-secondary)",
};
function Q() {
  let e = usePrefersReducedMotion();
  return (
    <ChartPanel
      header={
        <div className="flex items-center gap-2">
          <span className="text-2xl tracking-tight">44.0%</span>
          <Tag
            color="green"
            size="sm"
            className="shrink-0 font-sans font-semibold"
          >
            +30.0 pp · 1M
          </Tag>
        </div>
      }
    >
      <div className="@container/odds relative">
        <motion.div
          initial={
            !e && {
              clipPath: "inset(0 100% 0 0)",
            }
          }
          animate={{
            clipPath: "inset(0 0% 0 0)",
          }}
          transition={{
            duration: 0.5 * !e,
            ease: "easeOut",
          }}
        >
          <MiniChart
            chart={{
              w: 396,
              h: 155,
              plot: [0, 0, 396, 155],
              line: {
                d: "M0,127L3.3,127L6.6,127L9.9,127L13.2,125L16.5,125.7L19.8,124.9L23.1,124.9L26.4,125.9L29.7,125.7L33,126.5L36.3,125.7L39.6,125.7L43.5,125.4L46.8,120.6L50.1,121.7L53.4,120.7L56.7,121.8L60,121.1L63.3,121.7L66.6,121L69.9,120.9L73.2,120.9L76.5,120.6L79.8,120.6L83.1,120.3L86.4,120.1L89.7,119.8L93,119.7L96.3,120.1L99.6,120.2L102.9,120.1L106.2,120.1L109.5,118.2L112.8,117.1L116.1,112.3L119.4,102.7L122.7,105.9L126,102.7L129.3,103.9L132.6,105.1L135.9,105.1L139.2,105.1L142.5,107.5L145.8,107.5L149.7,107.5L153,107.3L156.3,111.1L159.6,109.3L162.9,103.3L166.2,103.4L169.5,105.4L172.8,104.1L176.1,101.8L179.4,103L182.7,101.9L186,104.3L189.3,102.6L192.6,105.7L195.9,104.9L199.2,107L202.5,106.3L205.8,107.5L209.1,110.2L212.4,109.4L215.7,107.7L219,107.5L222.3,107.8L225.6,106.5L228.9,105.4L232.2,105.1L235.5,105.1L238.8,105.1L242.1,105.1L245.4,105.1L248.7,105.1L252,105.1L255.3,105.4L258.6,105.9L261.9,105.7L265.2,105.7L268.5,105.7L271.8,105.4L275.1,94.7L278.4,90.4L281.7,91L285,89.4L288.3,82.2L291.6,81.8L294.9,74.7L298.2,55L301.5,45.5L304.8,49.9L308.1,50L311.4,49L314.7,38.7L318,44.8L321.3,45.2L324.6,46.8L327.9,52.2L331.2,44.7L335.1,35.8L338.4,26.8L341.7,4L345,19.3L348.3,15.5L351.6,19.7L354.9,30.1L358.2,41.4L361.5,27.5L364.8,30.1L368.1,35.5L371.4,32.1L374.7,41.6L378,35.8L381.3,44L384.6,47.2L387.9,49.1L391.2,42.6L394.5,48.3L396,46.8",
              },
            }}
          />
        </motion.div>
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
        >
          <text x={21.7} {...X}>
            Sep 6
          </text>
          <text
            x="30.15%"
            textAnchor="middle"
            className="@max-[300px]/odds:hidden"
            {...X}
          >
            Sep 15
          </text>
          <text
            x="55.3%"
            textAnchor="middle"
            className="@max-[300px]/odds:hidden"
            {...X}
          >
            Sep 22
          </text>
          <text x="100%" dx={-20.1} textAnchor="end" {...X}>
            Oct 6
          </text>
        </svg>
      </div>
    </ChartPanel>
  );
}
let J = "size-3.5",
  ee = [
    {
      at: 2260,
      label: "Understanding your alert",
      icon: <Lightbulb className={J} />,
    },
    {
      at: 3800,
      label: "Finding Lamine Yamal’s Ballon d’Or market",
      icon: <Search className={J} />,
    },
    {
      at: 4450,
      label: "Reading the latest market odds",
      icon: <ChartCandlestick className={J} />,
    },
    {
      at: 5100,
      label: "Preparing a one-time alert above 65%",
      icon: <Activity className={J} />,
    },
  ],
  et = "Alert me when Lamine Yamal’s Ballon d’Or odds exceed 65%.",
  er = [0.22, 1, 0.36, 1];
function CEn_({ onRestart }) {
  let [i, o] = useState("once"),
    [l, s] = useState(false),
    u = useRef(null),
    m = usePrefersReducedMotion(),
    g = usePreviewVisible(u),
    [y, x] = useState(0),
    v = useRef(0),
    [b, C] = useState(false),
    [w, L] = useState(false),
    [j, A] = useState(false);
  useEffect(() => {
    if (!j || !g || m) return;
    let e = window.setTimeout(() => C(true), 2e3);
    return () => window.clearTimeout(e);
  }, [j, g, m]);
  let M = y >= 10600;
  useEffect(() => {
    if (!g || m || M) return;
    let e = window.setInterval(() => {
      document.hidden ||
        ((v.current = Math.min(v.current + 40, 10600)),
        x(
          [
            10600, 10100, 8600, 8300, 7500, 6100, 5100, 4450, 3800, 2260, 2020,
            1700, 1500, 250, 0,
          ].find((e) => v.current >= e) ?? 0,
        ));
    }, 40);
    return () => window.clearInterval(e);
  }, [g, m, M]);
  let E = m ? 14e3 : y,
    N = E >= 10100,
    T = E >= 2020,
    _ = E >= 1700 && !T,
    I = E >= 6100,
    R = l || E >= 8600,
    D = E >= 250 ? et : "",
    B = ee
      .filter((e) => E >= e.at)
      .map((e, t) => ({
        label: e.label,
        icon: e.icon,
        running: !I && E < (ee[t + 1]?.at ?? 6100),
      })),
    z = (e, t = 0) => ({
      duration: m ? 0 : e,
      delay: m ? 0 : t,
      ease: er,
    });
  return (
    <div
      ref={u}
      className="relative flex h-full min-h-0 flex-col overflow-hidden p-4 md:p-6"
      aria-label="Notifications"
    >
      <motion.div
        style={{
          visibility: w || m ? "hidden" : "visible",
        }}
        className="relative my-auto grid min-h-[590px] w-full grid-cols-[minmax(0,1fr)] items-center"
        initial={false}
        animate={{
          clipPath: N ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)",
        }}
        transition={z(0.5)}
        aria-hidden={N}
        inert={N}
      >
        <motion.div
          className="relative mx-auto min-h-[590px] w-full max-w-[540px]"
          style={{
            transformOrigin: "82% 30%",
          }}
          animate={{
            scale: E >= 7500 && !m ? 1.85 : 1,
          }}
          transition={z(0.9)}
        >
          <motion.div
            className="absolute left-0 z-elevated w-full overflow-hidden rounded-[4px] bg-surface-secondary p-1"
            initial={
              !m && {
                top: "50%",
                y: "-50%",
                scale: 0.94,
              }
            }
            animate={{
              top: T ? "0%" : "50%",
              y: T ? "0%" : "-50%",
              scale: g || T || m ? 1 : 0.94,
            }}
            transition={z(0.65)}
          >
            <p
              aria-label="Notification prompt"
              className="flex flex-wrap content-start gap-x-[0.28em] px-3 py-2 text-sm leading-6 text-text-primary"
            >
              {et.split(" ").map((e, r) => (
                <span key={r} className="inline-flex overflow-hidden">
                  <motion.span
                    initial={{
                      y: "110%",
                    }}
                    animate={{
                      y: D ? 0 : "110%",
                    }}
                    transition={z(0.4, 0.035 * r)}
                  >
                    {e}
                  </motion.span>
                </span>
              ))}
            </p>
            <motion.div
              className="overflow-hidden"
              aria-hidden={T}
              inert={T}
              initial={false}
              animate={{
                height: 46 * !T,
                opacity: +!T,
              }}
              transition={{
                ...z(0.45),
                opacity: z(0.15),
              }}
            >
              <div className="flex justify-end gap-1.5 pt-1.5">
                <SiteComposer.IconButton
                  size="md"
                  tone="secondary"
                  aria-label="Dictation"
                  disabled={true}
                >
                  <Microphone className="size-5" />
                </SiteComposer.IconButton>
                <motion.div
                  className="relative"
                  animate={{
                    scale: _ ? [1, 0.84, 1] : 1,
                  }}
                  transition={{
                    duration: 0.28 * !m,
                    ease: er,
                  }}
                >
                  <SiteComposer.IconButton
                    aria-label="Send message"
                    size="md"
                    tone="primary"
                    onClick={() => {
                      v.current = 1700;
                      x(1700);
                    }}
                  >
                    <Send className="size-5" />
                  </SiteComposer.IconButton>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
          <div className="flex min-h-[590px] flex-col gap-4">
            <p
              aria-hidden="true"
              className="invisible flex flex-wrap gap-x-[0.28em] px-4 py-3 text-sm leading-6"
            >
              {et.split(" ").map((e, r) => (
                <span key={r} className="inline-flex">
                  {e}
                </span>
              ))}
            </p>
            {T && (
              <>
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={z(0.25, 0.55)}
                >
                  <P
                    className={"site-notifications__thinking"}
                    steps={B}
                    done={I}
                    leading={
                      <AnimatedLogoMark state="working" className="size-5" />
                    }
                  />
                </motion.div>
                {I ? (
                  <div className="flex flex-col gap-3">
                    <motion.p
                      initial={
                        !m && {
                          y: 12,
                          clipPath: "inset(0 0 100% 0)",
                        }
                      }
                      animate={{
                        y: 0,
                        clipPath: "inset(-4px)",
                      }}
                      transition={{
                        duration: 0.3 * !m,
                        ease: "easeOut",
                      }}
                      className="text-sm text-text-secondary"
                    >
                      Here’s your watch—approve to start.
                    </motion.p>
                    <motion.div
                      className="relative mr-auto w-full max-w-md"
                      initial={
                        !m && {
                          opacity: 0,
                          y: 16,
                          scale: 0.98,
                        }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.38 * !m,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <U
                        title="Lamine Yamal odds above 65%"
                        frequency={<CQ_ value={i} onChange={o} />}
                        action={
                          <motion.div
                            animate={{
                              scale: E >= 8300 && E < 8600 ? 0.92 : 1,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 20,
                            }}
                          >
                            <Button
                              variant="v2-primary"
                              size="xs"
                              className="shrink-0 gap-1.5 bg-surface-inverted text-text-inverted-primary hover:bg-surface-inverted/90"
                              onClick={() => s(true)}
                            >
                              <Eye
                                weight="Filled"
                                className="size-3.5 opacity-60"
                                aria-hidden="true"
                              />
                              <span className="sr-only">
                                {R ? "Watching" : "Watch"}
                              </span>
                              <motion.span
                                aria-hidden="true"
                                className="relative block h-5 overflow-hidden text-left"
                                initial={false}
                                animate={{
                                  width: R ? 62 : 42,
                                }}
                                transition={z(0.55)}
                              >
                                <motion.span
                                  className="absolute inset-0 whitespace-nowrap leading-5"
                                  animate={{
                                    y: R ? "-110%" : "0%",
                                  }}
                                  transition={z(0.55)}
                                >
                                  Watch
                                </motion.span>
                                <motion.span
                                  className="absolute inset-0 whitespace-nowrap leading-5"
                                  initial={{
                                    y: "110%",
                                  }}
                                  animate={{
                                    y: R ? "0%" : "110%",
                                  }}
                                  transition={z(0.65, 0.06)}
                                >
                                  Watching
                                </motion.span>
                              </motion.span>
                            </Button>
                          </motion.div>
                        }
                      >
                        <Y />
                      </U>
                    </motion.div>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
      {E >= 10600 ? (
        <CK_
          onEntered={() => L(true)}
          onReady={() => A(true)}
          closing={b}
          onClosed={onRestart}
        />
      ) : null}
      {I && !b && (
        <button
          type="button"
          onClick={onRestart}
          className="absolute right-4 bottom-4 z-elevated flex items-center gap-1.5 rounded-lg border border-border-secondary bg-surface-background px-2.5 py-1.5 text-xs text-text-secondary md:right-6"
        >
          <RotateCcw className="size-3.5" />
          Replay
        </button>
      )}
    </div>
  );
}
export function SiteNotifications() {
  let [e, n] = useState(0),
    a = useCallback(() => n((e) => e + 1), []);
  return <CEn_ key={e} onRestart={a} />;
}
