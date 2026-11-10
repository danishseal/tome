"use client";
/**
 * Chat-style prompt box used by the demo scenes.
 */
import { cn } from "@/app/components/lib/cn";

let ICON_BUTTON_TONES = {
    secondary:
      "rounded-xs bg-text-primary/[0.06] text-text-tertiary enabled:hover:bg-text-primary/[0.1]",
    primary:
      "rounded-xs bg-button-primary-default text-text-inverted-primary hover:bg-button-primary-hovered",
  },
  SiteComposer = Object.assign(
    function ({ children, className }) {
      return (
        <div
          className={cn(
            "flex min-h-0 w-full flex-col rounded-md bg-[var(--chat-composer-surface,var(--color-surface-secondary))] px-1 py-1",
            className,
          )}
        >
          {children}
        </div>
      );
    },
    {
      Row: function ({ children, className }) {
        return (
          <div className={cn("flex flex-wrap items-center gap-1", className)}>
            {children}
          </div>
        );
      },
      Input: function ({ children, className }) {
        return (
          <div
            className={cn("min-w-0 max-w-full flex-[1_0_auto] pl-2", className)}
          >
            {children}
          </div>
        );
      },
      Trailing: function ({ children, className }) {
        return (
          <div className={cn("ml-auto flex shrink-0 gap-1.5", className)}>
            {children}
          </div>
        );
      },
      IconButton: function ({
        tone,
        size = "md",
        className,
        type = "button",
        ...o
      }) {
        return (
          <button
            type={type}
            className={cn(
              "flex shrink-0 items-center justify-center border border-transparent transition-[background-color,color,border-color] duration-200 ease-out motion-reduce:transition-none",
              "md" === size ? "size-10 p-2.5" : "size-9",
              ICON_BUTTON_TONES[tone],
              className,
            )}
            {...o}
          />
        );
      },
    },
  );
export { SiteComposer };
