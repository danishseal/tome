"use client";
import { SiteWorkflow } from "../workflow/site-workflow";
import { FeaturePanel } from "./feature-panel";
import { SiteNotifications } from "./features";
import { SiteQuickTrade } from "./quick-trade";

/** The three product feature panels below the widgets grid. */
export function FeaturesSection() {
  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-8 px-6 pb-32 md:space-y-12 md:px-10">
      <FeaturePanel
        id="feature-workflows"
        title="Workflows"
        description="Connect signals, conditions, and trades in a workflow that runs for you."
        image="/site/feature-workflows-nature-v2.webp"
        tint="#e4e7dd"
        stageClassName="min-h-[300px] md:min-h-[428px]"
      >
        <SiteWorkflow />
      </FeaturePanel>
      <FeaturePanel
        id="feature-notifications"
        title="Notifications"
        description="Stay informed when your signals change or a trigger is met."
        image="/site/feature-notifications-nature-v2.webp"
        tint="#e0e5e8"
        flipped
        tall
        stageClassName="min-h-[760px]"
      >
        <SiteNotifications />
      </FeaturePanel>
      <FeaturePanel
        id="feature-quick-trade"
        title="Quick trade"
        description="Choose a market, set your size, and review your trade in a few clicks."
        image="/site/feature-quick-trade-nature-v2.webp"
        tint="#e9e0e3"
        tall
        stageClassName="min-h-[400px] md:min-h-[528px]"
      >
        <SiteQuickTrade />
      </FeaturePanel>
    </div>
  );
}
