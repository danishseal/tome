import type { Metadata } from "next";
import { QuickTradeDemo } from "../../components/quick-trade/quick-trade-demo";

export const metadata: Metadata = {
  title: "Quick trade demo",
  robots: { index: false },
};

/** Standalone scene embedded by the Quick trade panel on the landing page. */
export default function QuickTradeDemoPage() {
  return (
    <div className="flex h-full">
      <div
        data-site-scroller
        className="h-full w-full overflow-x-hidden overflow-y-auto bg-surface-background font-sans text-text-primary [overflow-anchor:none]"
      >
        <div className="site-rise__enter">
          <QuickTradeDemo />
        </div>
      </div>
    </div>
  );
}
