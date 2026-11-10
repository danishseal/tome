"use client";
/**
 * Message rows. The user's prompt rises in word by word (same motion as the
 * hero prompt); the assistant shows the hero's research rows while it
 * "thinks", collapses them into a "Worked on this request" summary, then
 * streams its reply in paragraph by paragraph followed by any cards.
 */
import { Loader2, Check } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { AngleDown } from "@/app/components/icons";
import { cn } from "@/app/components/lib/cn";
import { AnimatedLogoMark } from "@/app/components/ui/animated-logo";
import { ReplyCards } from "./cards";

const EASE = [0.22, 1, 0.36, 1];

export function UserMessage({ text, animate = true }) {
  const words = text.split(/\s+/);
  return (
    <motion.div
      layout="position"
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="flex justify-end"
    >
      <div className="max-w-[85%] rounded-xl rounded-br-sm bg-surface-secondary px-4 py-2.5 text-[15px] leading-[1.6] text-text-primary">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="flex flex-wrap gap-x-[0.28em]">
          {words.map((word, i) => (
            <span
              key={i}
              className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                initial={animate ? { y: "110%" } : false}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.05 + 0.04 * Math.min(i, 24),
                  ease: EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </div>
    </motion.div>
  );
}

/** Thinking rows: each step spins, then ticks, before the reply appears. */
export function ThinkingSteps({ steps, activeIndex, animate = true }) {
  return (
    <ol
      className="flex flex-col gap-1.5"
      aria-label="Working"
      aria-live="polite"
    >
      {steps.map((label, n) => {
        const running = n === activeIndex;
        const complete = n < activeIndex;
        return (
          <li
            key={label}
            data-running={running ? "" : undefined}
            data-complete={complete ? "" : undefined}
            className={cn(
              animate && "site-hero-demo__researchRow",
              "relative grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-2 text-sm leading-5 text-text-tertiary",
            )}
            style={{ visibility: n > activeIndex ? "hidden" : undefined }}
            aria-hidden={n > activeIndex}
          >
            {complete && n < steps.length - 1 && (
              <span
                className="absolute top-5 -bottom-1.5 left-[9px] border-l border-border-primary"
                aria-hidden="true"
              />
            )}
            <span
              className="relative flex size-5 items-center justify-center"
              aria-hidden="true"
            >
              <span className="site-hero-demo__researchIconLayer site-hero-demo__researchSpinner">
                <Loader2
                  className="size-4 animate-spin motion-reduce:animate-none"
                  strokeWidth={1.75}
                />
              </span>
              <span className="site-hero-demo__researchIconLayer site-hero-demo__researchCompleteIcon">
                <Check className="size-4" strokeWidth={1.75} />
              </span>
            </span>
            <span>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** "✓ Worked on this request ⌄" — expands to show the finished steps. */
function WorkSummary({ steps }) {
  const [open, setOpen] = useState(false);
  if (!steps?.length) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="mb-3 flex flex-col"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex w-fit items-center gap-2 text-sm text-text-tertiary transition-colors hover:text-text-primary"
      >
        <Check className="size-4" strokeWidth={1.75} aria-hidden="true" />
        <span>Worked on this request</span>
        <AngleDown
          weight="Filled"
          className={cn(
            "size-4 transition-transform duration-300 ease-out motion-reduce:transition-none",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden" inert={!open} aria-hidden={!open}>
          <div className="pt-2 pl-0.5">
            <ThinkingSteps steps={steps} activeIndex={steps.length} animate={false} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Reveals paragraphs one at a time with a soft rise. `stream` controls
 * whether the reveal is animated (new reply) or instant (history).
 */
function StreamedParagraphs({ paragraphs, stream, onDone }) {
  const [shown, setShown] = useState(stream ? 0 : paragraphs.length);
  useEffect(() => {
    if (!stream) return;
    if (shown >= paragraphs.length) {
      onDone?.();
      return;
    }
    const delay = 120 + Math.min(paragraphs[shown].length * 6, 700);
    const t = window.setTimeout(() => setShown((s) => s + 1), delay);
    return () => window.clearTimeout(t);
  }, [shown, stream, paragraphs, onDone]);

  return (
    <div className="flex flex-col gap-3 text-[15px] leading-[1.65] text-text-primary">
      {paragraphs.slice(0, shown).map((p, i) => (
        <motion.p
          key={i}
          initial={stream ? { opacity: 0, y: 6, filter: "blur(2px)" } : false}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.45, ease: EASE }}
          className={cn(i === 0 && paragraphs.length > 1 && "font-medium")}
        >
          {p}
        </motion.p>
      ))}
    </div>
  );
}

export function AssistantMessage({
  paragraphs,
  cards,
  steps,
  phase = "done",
  activeStep = 0,
  onStreamed,
}) {
  const thinking = phase === "thinking";
  const streaming = phase === "streaming";
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3"
    >
      <span className="mt-0.5 flex size-7 items-center justify-center">
        <AnimatedLogoMark
          state={thinking || streaming ? "working" : "idle"}
          className="size-6"
        />
      </span>
      <div className="min-w-0 pt-1">
        {thinking ? (
          <ThinkingSteps steps={steps} activeIndex={activeStep} />
        ) : (
          <>
            <WorkSummary steps={steps} />
            <StreamedParagraphs
              paragraphs={paragraphs}
              stream={streaming}
              onDone={onStreamed}
            />
            {phase === "done" ? <ReplyCards cards={cards} /> : null}
          </>
        )}
      </div>
    </motion.div>
  );
}
