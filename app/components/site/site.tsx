"use client";
import { useState } from "react";
import { FeaturesSection } from "../features/features-section";
import { SitePortfolio } from "../strategies/strategies";
import { SiteWidgets } from "../widgets/widgets";
import { Faq } from "./faq";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { WaitlistModal } from "./waitlist-modal";

/** Landing page shell. The page scrolls inside this element, not the window. */
export function Site() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const openWaitlist = () => setWaitlistOpen(true);
  return (
    <div className="flex h-full">
      <div
        id="top"
        data-site-scroller
        className="h-full w-full overflow-x-hidden overflow-y-auto bg-surface-background font-sans text-text-primary [overflow-anchor:none]"
      >
        <main className="site-rise__riseChildren">
          <Header onJoinWaitlist={openWaitlist} />
          <Hero onJoinWaitlist={openWaitlist} />
          <SiteWidgets />
          <FeaturesSection />
          <SitePortfolio />
          <Faq />
          <Footer />
        </main>
      </div>
      {waitlistOpen && <WaitlistModal onClose={() => setWaitlistOpen(false)} />}
    </div>
  );
}
