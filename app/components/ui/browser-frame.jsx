import { cn } from "../lib/cn";

const TRAFFIC_LIGHTS = ["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"];

/**
 * Frosted "app window" chrome that frames each product demo. `compact` is the
 * smaller variant used inside the feature panels.
 */
export function BrowserFrame({ children, className, compact = false }) {
  return (
    <div
      className={cn(
        "isolate flex flex-col border border-white/60 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]",
        compact ? "rounded-lg px-1 pb-1" : "rounded-2xl px-1.5 pb-1.5",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-white/45 backdrop-blur-xl",
          compact ? "rounded-lg" : "rounded-2xl",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "relative flex shrink-0 items-center",
          compact ? "h-6 gap-1.5 px-2" : "h-9 gap-2 px-2.5",
        )}
      >
        {TRAFFIC_LIGHTS.map((color) => (
          <span
            key={color}
            className={cn("rounded-full", color, compact ? "size-2" : "size-3")}
          />
        ))}
      </div>
      <div
        className={cn(
          "relative flex min-h-0 flex-1 flex-col overflow-hidden border border-border-secondary bg-surface-background",
          compact ? "rounded-md" : "rounded-[10px]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
