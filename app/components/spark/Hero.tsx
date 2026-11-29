"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGN_UP_URL } from "./home-content";
import { SparkButton } from "./SparkButton";
import { HeroDemo } from "./HeroDemo";

const BAR_PATHS = [
  "M53.6025 114.234C54.7801 113.17 56.5983 113.205 57.7334 114.34L64.0156 120.622C64.578 121.185 64.8935 121.948 64.8936 122.743C64.8936 123.539 64.578 124.302 64.0156 124.864L31.709 157.171C31.1464 157.733 30.3834 158.05 29.5879 158.05C28.7923 158.05 28.0294 157.733 27.4668 157.171L21.1846 150.889C20.0133 149.717 20.0133 147.818 21.1846 146.646L53.4912 114.34L53.6025 114.234Z",
  "M120.112 114.34C121.284 113.168 123.184 113.168 124.355 114.34L156.661 146.646C157.224 147.209 157.54 147.972 157.54 148.768C157.54 149.563 157.224 150.326 156.661 150.889L150.38 157.171C149.817 157.734 149.053 158.05 148.258 158.05C147.462 158.05 146.699 157.733 146.137 157.171L113.831 124.864C113.268 124.302 112.952 123.539 112.952 122.743C112.952 121.948 113.268 121.185 113.831 120.622L120.112 114.34Z",
  "M27.5781 21.0703C28.7557 20.0061 30.574 20.0418 31.709 21.1768L64.0156 53.4824C64.5782 54.045 64.8936 54.8089 64.8936 55.6045C64.8934 56.3999 64.5781 57.1631 64.0156 57.7256L57.7334 64.0068C56.5618 65.1784 54.6628 65.1783 53.4912 64.0068L21.1846 31.7012C20.6221 31.1386 20.3067 30.3756 20.3066 29.5801C20.3066 28.7844 20.622 28.0206 21.1846 27.458L27.4668 21.1768L27.5781 21.0703Z",
  "M146.249 21.0703C147.427 20.0064 149.245 20.0419 150.38 21.1768L156.661 27.458C157.224 28.0206 157.54 28.7844 157.54 29.5801C157.54 30.3756 157.224 31.1386 156.661 31.7012L124.355 64.0068C123.184 65.1784 121.284 65.1784 120.112 64.0068L113.831 57.7256C113.269 57.1631 112.952 56.4 112.952 55.6045C112.952 54.8088 113.268 54.045 113.831 53.4824L146.137 21.1768L146.249 21.0703Z",
];
const CROSS_PATH =
  "M93.1064 0C94.7631 0.000200173 96.1064 1.34327 96.1064 3V42.9512C96.1065 48.2962 96.261 53.7432 98.2432 58.707C101.951 67.993 109.333 75.3759 118.618 79.085C123.583 81.0682 129.032 81.2226 134.378 81.2227H174.328C175.985 81.2227 177.328 82.5658 177.328 84.2227V93.1064C177.328 93.9019 177.013 94.665 176.45 95.2275C175.888 95.7901 175.124 96.1064 174.328 96.1064H134.388C129.018 96.1065 123.545 96.2625 118.562 98.2627C109.304 101.979 101.945 109.349 98.2441 118.614C96.261 123.579 96.1064 129.028 96.1064 134.374V174.328C96.1064 175.985 94.7631 177.328 93.1064 177.328H84.2227C82.5658 177.328 81.2227 175.985 81.2227 174.328V134.373C81.2227 129.03 81.0684 123.585 79.0879 118.623C74.991 108.359 66.4054 100.42 55.7217 97.1953C52.6374 96.2644 49.3887 96.1064 46.167 96.1064H3C1.34327 96.1064 0.000207645 94.7631 0 93.1064V84.2227C0 82.5658 1.34315 81.2227 3 81.2227H42.9502C48.2962 81.2227 53.7443 81.0679 58.709 79.085C67.9977 75.3748 75.3818 67.9886 79.0889 58.6982C81.0684 53.7371 81.2227 48.2936 81.2227 42.9521V3C81.2227 1.34315 82.5658 0 84.2227 0H93.1064Z";

/** Logo scale that makes the pink cross spill past the viewport edges. */
const targetScale = () => {
  const sw = window.innerWidth;
  return sw > 768 ? (sw * 2.68) / 262 : 11;
};

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current!;
    const q = gsap.utils.selector(section);
    const svg = q(".sp-intro__svg");
    const headerBar = document.querySelector('[data-intro="header"]');
    const headerCta = document.querySelector('[data-intro="header-cta"]');
    const fadeIns = [headerBar, ...q('[data-intro="sub"], [data-intro="cta"], [data-intro="trial"], [data-intro="icon"]')];
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(svg, { opacity: 1, scale: targetScale, transformOrigin: "50% 50%" });
        gsap.set(q(".sp-intro__bar"), { opacity: 0 });
        gsap.set([q('[data-intro="heading"]'), fadeIns, headerCta], { opacity: 1 });
        return;
      }

      // 1. Initial state
      gsap.set(svg, { opacity: 0, rotation: 45, scale: 0.5, transformOrigin: "50% 50%" });
      gsap.set(q('[data-intro="heading"]'), { opacity: 0, y: 30 });
      gsap.set([headerBar, headerCta], { y: -20, opacity: 0 });

      // 2. Intro: logo spins in, then blows up into the pink backdrop while
      //    the copy and header fade in.
      const tl = gsap.timeline();
      tl.to(svg, { scale: 1, opacity: 1, rotation: 0, duration: 0.4, ease: "power1.inOut" })
        .to(svg, { scale: targetScale, duration: 0.6, delay: 0.43, ease: "power3.out", force3D: false }, "<0.6")
        .to(q(".sp-intro__bar"), { opacity: 0, duration: 0.2 }, "-=0.2")
        .to(q('[data-intro="heading"]'), { y: 0, opacity: 1, duration: 0.7 }, "<")
        .to(fadeIns, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, "<")
        .to(headerCta, { y: 0, opacity: 1, duration: 0.2 }, "-=0.2");

      // 3. After the intro, scrolling keeps growing the logo (scrubbed).
      tl.add(() => {
        const create = (end: string) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end,
            scrub: 0.5,
            invalidateOnRefresh: true,
            animation: gsap.fromTo(
              svg,
              { scale: targetScale },
              { scale: () => targetScale() * 4, ease: "none", force3D: false },
            ),
          });
        };
        mm.add("(min-width: 768px)", () => create("30% top"));
        mm.add("(max-width: 767px)", () => create("5% top"));
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="sp-hero" ref={root}>
      <div className="sp-intro" aria-hidden="true">
        <div className="sp-intro__box">
          <svg
            className="sp-intro__svg"
            preserveAspectRatio="xMidYMid meet"
            viewBox="0 0 178 178"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {BAR_PATHS.map((d) => (
              <path key={d} className="sp-intro__bar" d={d} fill="#FF99FF" />
            ))}
            <path fillRule="evenodd" clipRule="evenodd" d={CROSS_PATH} fill="#FF99FF" />
          </svg>
        </div>
      </div>

      <div className="sp-hero__content">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="sp-hero__icon"
          data-intro="icon"
          src="/spark/app-icon.webp"
          alt=""
          width={62}
          height={60}
        />
        <h1 className="sp-h1 sp-hero__title" data-intro="heading">
          Extend what <br />
          Squarespace <br />
          can do.
        </h1>
        <p className="sp-large sp-hero__sub" data-intro="sub">
          Squarespace, without the limits. <br />
          Design, animate and customize your Squarespace website without code.
        </p>
        <div className="sp-hero__cta" data-intro="cta">
          <SparkButton href={SIGN_UP_URL} variant="light" size="lg" width={13}>
            Get started for free
          </SparkButton>
        </div>
        <p className="sp-hero__trial" data-intro="trial">
          <span>Full access for 14 days. No credit card.</span>
        </p>
        <div className="sp-hero__video">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
