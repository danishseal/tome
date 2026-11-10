import { BrowserFrame } from "../ui/browser-frame";
import { cn } from "../lib/cn";

/**
 * Two-column feature block: a short description beside a framed product
 * demo on a tinted photo backdrop. `flipped` puts the demo on the left.
 */
export function FeaturePanel({
  id,
  title,
  description,
  image,
  tint,
  flipped = false,
  tall = false,
  stageClassName,
  children,
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "grid items-stretch gap-6 rounded-[2px] bg-text-primary/[0.04] p-3 md:gap-8 md:p-4",
        tall ? "md:min-h-[560px]" : "md:min-h-[460px]",
        flipped ? "md:grid-cols-[1.6fr_0.85fr]" : "md:grid-cols-[0.85fr_1.6fr]",
      )}
    >
      <div
        className={cn(
          "flex items-center px-5 py-4 md:px-8 md:py-16",
          flipped && "md:order-2",
        )}
      >
        <div className="flex max-w-[22rem] flex-col gap-3">
          <h2
            id={id}
            className="text-[20px] leading-[1.3] font-normal tracking-[-0.02em] text-text-primary"
          >
            {title}
          </h2>
          <p className="text-[14px] leading-[1.6] text-text-tertiary">
            {description}
          </p>
        </div>
      </div>
      <div
        role="group"
        aria-label={title}
        className={cn(
          "@container relative isolate overflow-hidden rounded-[2px]",
          stageClassName,
          flipped && "md:order-1",
        )}
        style={{ backgroundColor: tint }}
      >
        <img
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-65 contrast-[0.85] saturate-[0.2]"
          src={image}
        />
        <BrowserFrame
          compact
          className="absolute inset-x-[2cqw] inset-y-[3cqw] max-md:inset-3"
        >
          {children}
        </BrowserFrame>
      </div>
    </section>
  );
}
