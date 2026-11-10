"use client";
/**
 * The Anthropic news workflow graph shown in the Workflows panel, plus node
 * pieces (post signal, program action) reused by the strategy previews.
 */
import {
  ArrowDoorOut,
  Check,
  Infinite,
  SadSquare,
  SignalStream,
  SmileSquare,
} from "@/app/components/icons";
import { BrandLogo, ProtocolLogo } from "@/app/components/ui/logos";
import { siteImage } from "@/app/components/lib/site-image";
import { useState } from "react";
import { ArrowMarker, EdgeLayer, nearOf } from "@/app/components/graph/kit";
import { BoardNode, GraphCanvas } from "@/app/components/graph/canvas";
import { cn } from "@/app/components/lib/cn";
import * as Kit from "@/app/components/graph/kit";

let m = [
    {
      source: "signal:xql:ap-news",
      target: "trigger:POSITIVE",
      length: 292.5,
      d: "M 340,309.5 L 422,309.5 Q 428,309.5 428,303.5 L 428,170.5 Q 428,164.5 434,164.5 L 492,164.5",
    },
    {
      source: "signal:xql:ap-news",
      target: "trigger:NEGATIVE",
      length: 292.5,
      d: "M 340,412.5 L 398,412.5 Q 404,412.5 404,418.5 L 404,551.5 Q 404,557.5 410,557.5 L 492,557.5",
    },
    {
      source: "trigger:POSITIVE",
      target: "act:BUY_YES",
      length: 152,
      d: "M 832,164.5 L 984,164.5",
    },
    {
      source: "trigger:NEGATIVE",
      target: "act:SHORT",
      length: 152,
      d: "M 832,557.5 L 984,557.5",
    },
    {
      source: "trigger:NEWS_EXIT",
      target: "act:OUT",
      length: 244.7,
      d: "M 832,955 L 882,955 Q 896,955 896,969 L 896,1044.3 Q 896,1058.3 910,1058.3 L 984,1058.3",
    },
    {
      source: "trigger:PRICE_EXIT",
      target: "act:OUT",
      length: 244.7,
      d: "M 832,1197 L 906,1197 Q 920,1197 920,1183 L 920,1107.8 Q 920,1093.8 934,1093.8 L 984,1093.8",
    },
    {
      source: "signal:position:NEWS_EXIT",
      target: "trigger:NEWS_EXIT",
      length: 152,
      d: "M 340,955 L 492,955",
    },
    {
      source: "signal:position:PRICE_EXIT",
      target: "trigger:PRICE_EXIT",
      length: 152,
      d: "M 340,1197 L 492,1197",
    },
  ],
  g = {
    line: "M28,48.3C29.6,50.7,31.3,53.2,32.9,53.2C34.6,53.2,36.2,51.8,37.8,51.8C39.5,51.8,41.1,56,42.7,56C44.4,56,46,55.7,47.6,55.1C49.3,54.6,50.9,48,52.6,48C54.2,48,55.8,53.6,57.5,54.1C59.1,54.5,60.7,54.8,62.4,54.8C64,54.8,65.7,47.5,67.3,47.5C68.9,47.5,70.6,49,72.2,50.4C73.8,51.7,75.5,55.5,77.1,55.5C78.8,55.5,80.4,55.2,82,54.6C83.7,54,85.3,45.5,86.9,45.5C88.6,45.5,90.2,48.2,91.9,48.2C93.5,48.2,95.1,38.6,96.8,38.1C98.4,37.5,100,37.7,101.7,37.3C103.3,36.8,105,35.1,106.6,35.1C108.2,35.1,109.9,41.1,111.5,41.1C113.1,41.1,114.8,33.8,116.4,33.8C118.1,33.8,119.7,41,121.3,42.4C123,43.8,124.6,44.5,126.2,44.5C127.9,44.5,129.5,41.5,131.2,39.9C132.8,38.3,134.4,34.7,136.1,34.7C137.7,34.7,139.3,45,141,45C142.6,45,144.3,38.3,145.9,38.3C147.5,38.3,149.2,40.9,150.8,40.9C152.4,40.9,154.1,40.9,155.7,40.9C157.4,40.9,159,30.5,160.6,29.5C162.3,28.5,163.9,28,165.5,27.9C167.2,27.9,168.8,27.9,170.5,27.9C172.1,27.8,173.7,26,175.4,26C177,26,178.6,28,180.3,28.7C181.9,29.4,183.6,30.1,185.2,30.1C186.8,30.1,188.5,28.5,190.1,27.3C191.7,26.1,193.4,22.8,195,22.8C196.7,22.8,198.3,25.8,199.9,25.8C201.6,25.8,203.2,21.4,204.8,21.4C206.5,21.4,208.1,28.8,209.8,29.7C211.4,30.5,213,31,214.7,31C216.3,31,217.9,28.9,219.6,28.1C221.2,27.3,222.9,26.1,224.5,26.1C226.1,26.1,227.8,30.1,229.4,30.1C231,30.1,232.7,28.5,234.3,26.8C236,25.1,237.6,22.1,239.2,19.8C240.9,17.5,242.5,12.8,244.1,12.8C245.8,12.8,247.4,18.2,249.1,19.9C250.7,21.7,252.3,22.5,254,23.5C255.6,24.4,257.2,25.6,258.9,25.6C260.5,25.6,262.2,12.6,263.8,12.6C265.4,12.6,267.1,22.9,268.7,22.9C270.3,22.9,272,15,273.6,15C275.3,15,276.9,21,278.5,21C280.2,21,281.8,7.3,283.4,7.3C285.1,7.3,286.7,8,288.4,9.6C290,11.2,291.6,19.5,293.3,19.5C294.9,19.5,296.5,6,298.2,6C299.8,6,301.5,15.1,303.1,15.1C304.7,15.1,306.4,12.3,308,9.5",
    y: [
      [42.6, "65"],
      [9.5, "75"],
    ],
    x: [
      [28, "start", "Sep 11"],
      [126.2, "middle", "Sep 13"],
      [294.7, "end", "Sep 18"],
    ],
    change: "+18.46%",
    ranges: ["1H", "6H", "1D", "1W", "1M"],
  },
  y = {
    line: "M48,10.4C49.5,13,51,15.7,52.6,15.7C54.1,15.7,55.6,12.7,57.1,12.3C58.6,11.9,60.2,12.1,61.7,11.7C63.2,11.2,64.7,6,66.2,6C67.8,6,69.3,17.8,70.8,17.8C72.3,17.8,73.8,7.5,75.4,7.5C76.9,7.5,78.4,8.2,79.9,9.4C81.5,10.6,83,17.5,84.5,17.5C86,17.5,87.5,16.8,89.1,16.8C90.6,16.8,92.1,20.8,93.6,20.8C95.1,20.8,96.7,14,98.2,14C99.7,14,101.2,18.3,102.7,20.1C104.3,21.9,105.8,24.7,107.3,24.7C108.8,24.7,110.3,20.2,111.9,19.7C113.4,19.3,114.9,19.5,116.4,19C117.9,18.6,119.5,15.3,121,15.3C122.5,15.3,124,26.3,125.5,26.3C127.1,26.3,128.6,16.4,130.1,16.4C131.6,16.4,133.1,16.9,134.7,17.3C136.2,17.8,137.7,18.7,139.2,19.1C140.7,19.5,142.3,19.7,143.8,19.7C145.3,19.7,146.8,19.4,148.4,19.4C149.9,19.4,151.4,28.9,152.9,28.9C154.4,28.9,156,21.3,157.5,21.3C159,21.3,160.5,23.3,162,24.7C163.6,26.2,165.1,29.9,166.6,29.9C168.1,29.9,169.6,23.6,171.2,23.6C172.7,23.6,174.2,33.7,175.7,33.7C177.2,33.7,178.8,27.8,180.3,27.8C181.8,27.8,183.3,40.2,184.8,40.2C186.4,40.2,187.9,36.3,189.4,36.3C190.9,36.3,192.4,39.9,194,39.9C195.5,39.9,197,33.9,198.5,33.9C200,33.9,201.6,36.1,203.1,37.3C204.6,38.6,206.1,41.5,207.6,41.5C209.2,41.5,210.7,38.8,212.2,37.7C213.7,36.7,215.3,35.1,216.8,35.1C218.3,35.1,219.8,47.4,221.3,48.2C222.9,48.9,224.4,49.3,225.9,49.3C227.4,49.3,228.9,44.9,230.5,42.7C232,40.4,233.5,35.9,235,35.9C236.5,35.9,238.1,43,239.6,43C241.1,43,242.6,36.8,244.1,36.8C245.7,36.8,247.2,51.6,248.7,52.2C250.2,52.9,251.7,53.2,253.3,53.2C254.8,53.2,256.3,52.5,257.8,51.9C259.3,51.3,260.9,50.1,262.4,49.4C263.9,48.7,265.4,48,266.9,48C268.5,48,270,48.4,271.5,48.4C273,48.4,274.6,43.4,276.1,43.4C277.6,43.4,279.1,47.9,280.6,49.4C282.2,51,283.7,52.7,285.2,52.7C286.7,52.7,288.2,47.1,289.8,47.1C291.3,47.1,292.8,51.1,294.3,52.1C295.8,53.2,297.4,53.8,298.9,53.8C300.4,53.8,301.9,47.9,303.4,47.9C305,47.9,306.5,52,308,56",
    y: [
      [42.7, "$2,150"],
      [12.4, "$2,250"],
    ],
    x: [
      [48, "start", "Sep 11"],
      [148.4, "middle", "Sep 13"],
      [294.7, "end", "Sep 18"],
    ],
    change: "-6.68%",
    ranges: ["1D", "1W", "1M", "ALL"],
  };
let WORKFLOW_NODES = Object.entries({
    "signal:xql:ap-news": {
      x: 0,
      y: 230,
      w: 340,
      h: 234,
    },
    "signal:position:NEWS_EXIT": {
      x: 0,
      y: 836,
      w: 340,
      h: 210,
    },
    "signal:position:PRICE_EXIT": {
      x: 0,
      y: 1106.5,
      w: 340,
      h: 153,
    },
    "trigger:POSITIVE": {
      x: 492,
      y: 131.5,
      w: 340,
      h: 66,
    },
    "trigger:NEGATIVE": {
      x: 492,
      y: 524.5,
      w: 340,
      h: 66,
    },
    "trigger:NEWS_EXIT": {
      x: 492,
      y: 877.5,
      w: 340,
      h: 155,
    },
    "trigger:PRICE_EXIT": {
      x: 492,
      y: 1164,
      w: 340,
      h: 66,
    },
    "act:BUY_YES": {
      x: 984,
      y: 0,
      w: 340,
      h: 329,
    },
    "act:SHORT": {
      x: 984,
      y: 421,
      w: 340,
      h: 273,
    },
    "act:OUT": {
      x: 984,
      y: 1040.5,
      w: 340,
      h: 71,
    },
  }).map(([e, t]) => ({
    id: e,
    ...t,
  })),
  C = "size-[1.05em] shrink-0 overflow-hidden rounded-[25%]",
  w = (
    <SignalStream
      className="size-[1em] shrink-0"
      aria-hidden="true"
      weight="Filled"
    />
  ),
  L = (
    <SmileSquare
      className="size-[1em] shrink-0"
      aria-hidden="true"
      weight="Filled"
    />
  ),
  j = (
    <SadSquare
      className="size-[1em] shrink-0"
      aria-hidden="true"
      weight="Filled"
    />
  ),
  A = (
    <Kit.Named
      logo={<ProtocolLogo protocol="hyperliquid" shape="bare" className={C} />}
    >
      Hyperliquid
    </Kit.Named>
  ),
  k = (
    <span title="Waiting" className="flex min-w-0">
      <Kit.Pill tone="waiting" live={true}>
        Waiting
      </Kit.Pill>
    </span>
  );
function XLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-5 shrink-0 text-text-primary"
      aria-label="X (Twitter)"
    >
      <path
        transform="translate(4 4) scale(0.6666667)"
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}
function PostSignal({ title, tint, ink, near, more = false, post }) {
  return (
    <Kit.SignalCard width={340} tint={tint} ink={ink} near={near}>
      <div className="flex min-w-0 flex-col gap-2.5">
        <div
          data-signal-title=""
          className="flex min-w-0 items-center justify-between gap-2 px-[5px]"
        >
          <p className="flex min-w-0 items-center gap-1.5 text-base leading-snug font-medium text-text-primary">
            {title}
          </p>
        </div>
        <div data-signal-panel="" className="flex min-w-0 flex-col gap-1.5">
          <div className="flex min-w-0 flex-col gap-1.5 rounded-lg bg-surface-tertiary px-2 py-1.5">
            <div className="flex min-w-0 items-center gap-2 px-0.5">
              <img
                alt=""
                src={siteImage(post.image) ?? undefined}
                className="size-7 shrink-0 overflow-hidden rounded-[9px] object-cover"
              />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-xs leading-4 font-medium text-text-secondary">
                  {post.name}
                </span>
                {post.handle ? (
                  <span className="truncate text-[11px] leading-4 text-text-tertiary">
                    {post.handle}
                  </span>
                ) : null}
              </span>
              <time
                dateTime={post.at}
                className="ml-auto shrink-0 self-start text-right text-[11px] leading-4 text-text-tertiary"
              >
                {post.time}
              </time>
            </div>
            <div className="flex min-w-0 items-center gap-2 px-0.5">
              <Kit.Pill tone="met" className="shrink-0">
                Match
              </Kit.Pill>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 px-0.5">
              <div data-post-body="" className="relative">
                <p
                  data-post-text=""
                  className="line-clamp-3 text-[13px] leading-5 break-words whitespace-pre-line text-text-secondary"
                >
                  {post.text}
                </p>
              </div>
              {more ? (
                <span className="w-fit text-[11px] leading-4 text-data-blue">
                  Read more
                </span>
              ) : null}
              <div className="-mx-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 px-0.5 pt-1 text-[11px] leading-4 text-text-tertiary">
                <a className="ml-auto shrink-0 text-data-blue hover:underline">
                  {post.link}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Kit.SignalCard>
  );
}
function ProgramAction({ near, pill, exit = false, foot, children }) {
  return (
    <Kit.PlainCard kind="trade" width={340} near={near}>
      <div className="flex min-w-0 flex-col gap-1.5">
        <Kit.ActionHead
          pill={pill}
          label={exit ? "Exit" : undefined}
          glyph={
            exit ? (
              <ArrowDoorOut
                className="size-4 text-data-coral"
                aria-hidden="true"
                weight="Filled"
              />
            ) : undefined
          }
        />
        <div className="flex min-w-0 flex-col gap-2">{children}</div>
      </div>
      {foot}
    </Kit.PlainCard>
  );
}
let E =
    "min-w-0 px-[5px] text-[13px] leading-6 break-words text-text-secondary",
  N = "workflow-arrow";
export function WorkflowBoard({ ref }) {
  let [i, o] = useState(null),
    l = nearOf(m, i);
  return (
    <GraphCanvas
      ref={ref}
      board={WORKFLOW_NODES}
      defaultViewport={{
        x: 0,
        y: 0,
        zoom: 1,
      }}
      minZoom={0.05}
      maxZoom={1.6}
      className="h-full w-full bg-surface-background"
    >
      <EdgeLayer className="absolute top-0 left-0">
        <defs>
          <ArrowMarker id={N} color="var(--color-text-quaternary)" />
        </defs>
        {m.map((e, r) => {
          let n = null !== i && (e.source === i || e.target === i),
            [a, o] = /M ([\d.]+),([\d.]+)/.exec(e.d).slice(1).map(Number),
            l = `${N}-${r}`;
          return (
            <g
              key={l}
              data-graph-edge=""
              data-source={e.source}
              data-target={e.target}
            >
              <marker
                id={l}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path
                  d="M 0 0 L 10 5 L 0 10 Z"
                  className={cn(
                    "fill-grayscale-400",
                    "site-workflow__arrowhead",
                  )}
                />
              </marker>
              <path
                data-edge-path=""
                d={e.d}
                fill="none"
                markerEnd={`url(#${N})`}
                className={"site-workflow__edge"}
                style={{
                  strokeWidth: n ? 2 : 1.5,
                  "--draw-length": e.length,
                  "--edge-arrow": `url(#${l})`,
                }}
              />
              <circle
                cx={a + 1.25}
                cy={o}
                r={3.5}
                className="pointer-events-none"
              />
            </g>
          );
        })}
      </EdgeLayer>
      {WORKFLOW_NODES.map((e) => (
        <BoardNode key={e.id} id={e.id} at={e} onHover={o}>
          {(function (e, r) {
            switch (e) {
              case "signal:xql:ap-news":
                return (
                  <PostSignal
                    tint="bg-text-primary"
                    ink="text-text-primary"
                    near={r}
                    title={
                      <>
                        <XLogo />
                        <span>
                          <Kit.W>AP news</Kit.W>
                        </span>
                      </>
                    }
                    post={{
                      image:
                        "/api/backend/api/v1/data/logo/proxy?url=https%3A%2F%2Fpbs.twimg.com%2Fprofile_images%2F1736863672029310976%2FgzIskvxa_200x200.jpg",
                      name: "The Associated Press",
                      handle: "@AP",
                      at: "2026-02-24T19:35:51.000Z",
                      time: "Feb 25, 3:35 AM",
                      text: "Defense Secretary Pete Hegseth gives Anthropic a Friday deadline to open its AI technology for unrestricted military use or risk losing contract…",
                      href: "https://x.com/AP/status/2026380573774684549",
                      link: "View post",
                    }}
                  />
                );
              case "signal:position:NEWS_EXIT":
                return (
                  <PostSignal
                    tint="bg-text-accent-green"
                    ink="text-text-accent-green"
                    near={r}
                    title={
                      <span>
                        <Kit.W>CNN news</Kit.W>
                      </span>
                    }
                    post={{
                      image: "/images/cnn.png",
                      name: "CNN",
                      at: "2026-09-25T21:02:00.000Z",
                      time: "Sep 26, 5:02 AM",
                      text: "Federal appeals court rules Pentagon’s blacklist of Anthropic was legal",
                      href: "https://krdo.com/money/cnn-business-consumer/2026/09/25/federal-appeals-court-rules-pentagons-blacklist-of-anthropic-was-legal/",
                      link: "Read article",
                    }}
                  />
                );
              case "signal:position:PRICE_EXIT": {
                let e =
                    "relative flex rounded-full ring-[2.5px] ring-surface-tertiary",
                  n =
                    "size-5 shrink-0 overflow-hidden rounded-full bg-surface-tertiary";
                return (
                  <Kit.SignalCard
                    width={340}
                    tint="bg-data-cyan"
                    ink="text-data-cyan"
                    near={r}
                  >
                    <div className="flex min-w-0 flex-col gap-1.5">
                      <Kit.Question>Position return</Kit.Question>
                      <Kit.ReadingPanel
                        logo={
                          <span className="isolate flex shrink-0 items-center -space-x-2">
                            <span className={e}>
                              <BrandLogo
                                provider="polymarket"
                                shape="bare"
                                className={n}
                              />
                            </span>
                            <span className={e}>
                              <ProtocolLogo
                                protocol="hyperliquid"
                                shape="bare"
                                className={n}
                              />
                            </span>
                          </span>
                        }
                        source="Polymarket · Hyperliquid"
                        value="+5%"
                        tone="text-text-accent-green"
                      />
                    </div>
                  </Kit.SignalCard>
                );
              }
              case "trigger:POSITIVE":
              case "trigger:NEGATIVE": {
                let n = "trigger:POSITIVE" === e;
                return (
                  <Kit.TriggerCard width={340} met={false} near={r}>
                    <Kit.Test>
                      <Kit.Chip tone={n ? "yes" : "no"} icon={n ? L : j}>
                        {n ? "Positive" : "Negative"}
                      </Kit.Chip>
                      <Kit.W> </Kit.W>
                      <Kit.W>
                        {n
                          ? "Good news for Anthropic?"
                          : "Bad news for Anthropic?"}
                      </Kit.W>
                    </Kit.Test>
                  </Kit.TriggerCard>
                );
              }
              case "trigger:NEWS_EXIT":
                return (
                  <Kit.TriggerCard width={340} met={false} near={r}>
                    <Kit.Test>
                      <Kit.W>News opposes our position?</Kit.W>
                    </Kit.Test>
                    <div className="mt-2 flex flex-col items-start gap-1.5 text-sm leading-6 text-text-secondary">
                      <div className="flex w-full flex-wrap items-center gap-1.5">
                        <Kit.Chip tone="yes" icon={L}>
                          Positive news
                        </Kit.Chip>
                        <Kit.W>+</Kit.W>
                        <Kit.Chip tone="plain" icon={w}>
                          ANTH
                        </Kit.Chip>
                        <Kit.W>short</Kit.W>
                      </div>
                      <div className="w-full">
                        <Kit.Join className="mb-1.5">
                          <Kit.Chip tone="operator">or</Kit.Chip>
                        </Kit.Join>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Kit.Chip tone="no" icon={j}>
                            Negative news
                          </Kit.Chip>
                          <Kit.W>+</Kit.W>
                          <Kit.Chip tone="plain" icon={w}>
                            Yes
                          </Kit.Chip>
                          <Kit.W>shares</Kit.W>
                        </div>
                      </div>
                    </div>
                  </Kit.TriggerCard>
                );
              case "trigger:PRICE_EXIT": {
                let e = (e, r, n) => (
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    {e}
                    <span
                      title={e}
                      className={cn(
                        "mx-px inline-flex h-[calc(1em+8px)] items-center rounded bg-[color-mix(in_oklab,currentColor_16%,transparent)] px-1 py-0 align-middle text-[1em] leading-none font-semibold tabular-nums",
                        n,
                      )}
                    >
                      {r}
                      <span className="opacity-70">%</span>
                    </span>
                  </span>
                );
                return (
                  <Kit.TriggerCard width={340} met={false} near={r}>
                    <Kit.Test>
                      <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                        {e("Take profit", "30", "text-text-accent-green")}
                        <Kit.Chip tone="operator">or</Kit.Chip>
                        {e("Stop loss", "25", "text-text-accent-red")}
                      </span>
                    </Kit.Test>
                  </Kit.TriggerCard>
                );
              }
              case "act:BUY_YES":
                return (
                  <ProgramAction near={r} pill={k}>
                    <p className="min-w-0 px-[5px] text-base leading-snug font-medium break-words text-text-primary">
                      <Kit.W>{"If "}</Kit.W>
                      <Kit.Chip tone="yes" icon={L} wrap={true}>
                        Positive Good news for Anthropic?
                      </Kit.Chip>
                      <Kit.W>{" says yes, buy "}</Kit.W>
                      <Kit.Compare sign="≤" />
                      <Kit.W> </Kit.W>
                      <Kit.Chip tone="plain">$5</Kit.Chip>
                      <Kit.W>{" of "}</Kit.W>
                      <Kit.Named
                        badge={true}
                        logo={
                          <span className={cn(C, "inline-block")}>
                            <span className="flex size-full items-center justify-center rounded-full bg-surface-tertiary text-[0.55em] font-medium text-text-tertiary">
                              A
                            </span>
                          </span>
                        }
                      >
                        ANTHROPIC_YES
                      </Kit.Named>
                    </p>
                    <p className={E} />
                    <Kit.PriceChart
                      chart={{
                        ...g,
                        price: (
                          <span className="inline-flex items-baseline tabular-nums">
                            75<span className="whitespace-pre">¢</span>
                          </span>
                        ),
                      }}
                      heading={
                        <Kit.MarketHeading image="https://polymarket-upload.s3.us-east-2.amazonaws.com/will-anthropic-have-the-top-ai-model-on-february-28-2aPXb3voV_7Y.png">
                          Will Anthropic have the best AI model at the end of
                          December 2026?
                        </Kit.MarketHeading>
                      }
                    />
                  </ProgramAction>
                );
              case "act:SHORT":
                return (
                  <ProgramAction
                    near={r}
                    pill={
                      <span title="Completed 1×" className="flex min-w-0">
                        <Kit.Pill
                          tone="met"
                          icon={
                            <Check
                              className="size-[1cap] shrink-0 self-baseline text-current"
                              aria-hidden="true"
                              weight="Filled"
                            />
                          }
                        >
                          Completed 1×
                        </Kit.Pill>
                      </span>
                    }
                    foot={
                      <Kit.Foot
                        terms={
                          <>
                            <Kit.Chip tone="plain">5×</Kit.Chip>
                            <Kit.W>leverage</Kit.W>
                          </>
                        }
                      >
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
                      </Kit.Foot>
                    }
                  >
                    <div className="flex min-w-0 items-center gap-1.5 px-[5px]">
                      <p className="min-w-0 text-base leading-snug font-medium break-words text-text-primary">
                        <Kit.W>{"Short "}</Kit.W>
                        <Kit.Named
                          badge={true}
                          logo={
                            <img
                              alt=""
                              src={
                                siteImage(
                                  "/api/backend/api/v1/data/logo/hyperliquid/io%3AANTH",
                                ) ?? undefined
                              }
                              className={cn(C, "object-contain")}
                            />
                          }
                        >
                          ANTH
                        </Kit.Named>
                        <Kit.W>{" on "}</Kit.W>
                        {A}
                      </p>
                    </div>
                    <p className={E}>
                      <Kit.W>{"Allocate "}</Kit.W>
                      <Kit.Term label="Amount" pen={false}>
                        $20
                      </Kit.Term>
                    </p>
                    <Kit.PriceChart
                      chart={{
                        ...y,
                        price: (
                          <span className="inline-flex items-baseline tabular-nums">
                            $2,106
                          </span>
                        ),
                      }}
                    />
                  </ProgramAction>
                );
              case "act:OUT":
                return (
                  <ProgramAction near={r} pill={k} exit={true}>
                    <div className="flex min-w-0 flex-col gap-2 px-1">
                      <p className="min-w-0 text-base leading-snug font-medium text-text-primary">
                        <Kit.W>Close positions</Kit.W>
                      </p>
                      <p className="text-[13px] leading-5 text-text-secondary" />
                    </div>
                  </ProgramAction>
                );
            }
          })(e.id, l.has(e.id))}
        </BoardNode>
      ))}
    </GraphCanvas>
  );
}
export { PostSignal, ProgramAction, WORKFLOW_NODES, XLogo };
