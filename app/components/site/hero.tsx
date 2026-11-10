"use client";
import { SiteHeroDemo } from "../hero/hero-demo";
import { BrowserFrame } from "../ui/browser-frame";
import { WaitlistButton } from "./buttons";

/** Page intro: headline, call to action and the animated product demo. */
export function Hero({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-6 pt-14 pb-24 md:px-10">
      <div className="flex flex-col items-start gap-5">
        <div className="flex flex-col gap-4">
          <h1 className="text-[32px] leading-[1.15] font-normal tracking-[-0.02em] text-text-primary">
            Intelligence at your fingertips.
          </h1>
          <p className="max-w-[48rem] text-[15px] leading-[1.55] text-text-tertiary">
            Turn your ideas into strategies that watch the markets and trade for
            you.
          </p>
        </div>
        <WaitlistButton onClick={onJoinWaitlist} />
      </div>
      <div className="@container relative h-[min(760px,calc(100dvh-140px))] min-h-[560px] w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-45 saturate-[1.9]"
          style={{
            backgroundImage:
              'image-set(url("/site/hero-backdrop-painted.avif") type("image/avif"), url("/site/hero-backdrop-painted.jpg") type("image/jpeg"))',
          }}
        />
        <BrowserFrame className="absolute inset-x-[2cqw] top-[4cqw] bottom-[2cqw] max-md:inset-3">
          <SiteHeroDemo />
        </BrowserFrame>
      </div>
    </section>
  );
}
