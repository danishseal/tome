"use client";
import { Icon } from "../icons";

/** Classes shared by every button-like control on the page. */
export const BUTTON_BASE =
  "relative inline-flex items-center justify-center whitespace-nowrap motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&:where(button)]:select-none cursor-pointer disabled:cursor-not-allowed";

/** Raised pill used for "Join waitlist" and "Replay". */
export const RAISED_BUTTON =
  "rounded-lg font-medium text-text-tertiary hover:text-text-primary active:scale-[0.97] active:text-text-tertiary bg-[hsl(0_0%_98%)] shadow-[0_0_0_2.5px_var(--color-border-secondary),0_4px_12px_-4px_rgba(0,0,0,0.18)] transition-[background-color,color,scale] duration-300 ease-out hover:bg-surface-tertiary";

/**
 * "Join waitlist" call to action. An arrow slides in from the left on hover.
 * `compact` is the header variant.
 */
export function WaitlistButton({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${BUTTON_BASE} ${RAISED_BUTTON} group w-fit gap-0 overflow-hidden ${
        compact ? "h-8 px-4 text-[13px] max-[399px]:px-3" : "h-9 px-5 text-sm"
      }`}
    >
      Join waitlist
      <span
        aria-hidden="true"
        className={`flex w-0 shrink-0 overflow-hidden transition-[width] duration-300 ease-out motion-reduce:transition-none ${
          compact
            ? "group-hover:w-[18px] group-focus-visible:w-[18px]"
            : "group-hover:w-5 group-focus-visible:w-5"
        }`}
      >
        <Icon
          name="arrow-right"
          size={compact ? 14 : 16}
          className="ml-1 shrink-0 -translate-x-[calc(100%+4px)] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
        />
      </span>
    </button>
  );
}
