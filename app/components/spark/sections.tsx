/* eslint-disable @next/next/no-img-element */
import {
  badges,
  benefits,
  features,
  footerColumns,
  SIGN_UP_URL,
  socials,
  testimonials,
} from "./home-content";
import { BackToTop } from "./BackToTop";
import { Faq } from "./Faq";
import { FeatureCard } from "./FeatureCard";
import { FillHeading } from "./FillHeading";
import { RevealHeading } from "./RevealHeading";
import { SparkButton } from "./SparkButton";
import { ToolkitTabs } from "./ToolkitTabs";

export function ToolkitSection() {
  return (
    <section className="sp-section sp-toolkit">
      <h2 className="sp-h2">The ultimate toolkit for Squarespace.</h2>
      <p className="sp-toolkit__lead">
        Spark gives you all the tools you need to build a more powerful Squarespace website, right inside
        the Squarespace editor. From custom interactions and animations to galleries, popups, menus and
        more — all in one tool.
      </p>
      <SparkButton href="/how-it-works" width={9}>
        How it works
      </SparkButton>
      <ToolkitTabs />
    </section>
  );
}

export function AiSection() {
  return (
    <section className="sp-section sp-ai">
      <img className="sp-ai__img" src="/spark/spark-ai.webp" alt="Spark AI assistant inside the Squarespace editor" loading="lazy" />
      <div className="sp-ai__copy">
        <p className="sp-large">Coming soon</p>
        <h3 className="sp-h3">Build with AI, right inside Squarespace.</h3>
        <p className="sp-ai__body">
          Build and customize your website directly inside the Squarespace editor. Describe an idea, ask
          for a change, or create something new — Spark takes care of it all.
        </p>
        <SparkButton href={SIGN_UP_URL}>Get started for free</SparkButton>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <>
      <section className="sp-section sp-features-head">
        <FillHeading />
        <p>
          An ever-growing collection of features to take your Squarespace site further. New updates every
          month.
        </p>
        <SparkButton href="/customizations">Browse all features</SparkButton>
      </section>
      <section className="sp-section sp-grid-section">
        <ul className="sp-grid">
          {features.map((f) => (
            <FeatureCard key={f.href} feature={f} />
          ))}
        </ul>
      </section>
    </>
  );
}

export function BenefitsSection() {
  return (
    <section className="sp-section sp-benefits">
      {benefits.map((b) => (
        <div key={b.body} className="sp-benefit">
          <img src={b.icon} alt="" width={47} height={47} loading="lazy" />
          <h3 className="sp-h3">
            {b.title.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h3>
          <p>{b.body}</p>
        </div>
      ))}
    </section>
  );
}

export function ImageBand() {
  return (
    <section className="sp-band">
      <img src="/spark/home-bg.webp" alt="A designer customizing a Squarespace site with Spark" loading="lazy" />
    </section>
  );
}

export function LovedSection() {
  return (
    <section className="sp-section sp-loved">
      <h2 className="sp-h2">Loved by designers, businesses &amp; Squarespace users worldwide.</h2>
      <img className="sp-loved__trust" src="/spark/trustpilot.webp" alt="Rated 4.7, Excellent on Trustpilot" loading="lazy" />
    </section>
  );
}

/**
 * Desktop: infinite testimonial marquee (50px/s; the list is doubled so the
 * loop is seamless). Mobile: a swipeable row of taller cards.
 */
export function TestimonialMarquee() {
  return (
    <section className="sp-marquee" aria-label="Testimonials">
      <div className="sp-marquee__track">
        {[...testimonials, ...testimonials].map((t, i) => (
          <div key={i} className="sp-marquee__item" aria-hidden={i >= testimonials.length}>
            <img src={t.src} alt={`Testimonial from ${t.alt}`} loading="lazy" />
          </div>
        ))}
      </div>
      <ul className="sp-marquee__swipe">
        {testimonials.map((t) => (
          <li key={t.mobileSrc}>
            <img src={t.mobileSrc} alt={`Testimonial from ${t.alt}`} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="sp-section sp-faq-section">
      <div className="sp-faq-section__aside">
        <p className="sp-large">
          Can’t find what you’re looking for ? We’re here to help! Contact us for any questions or
          inquiries.
        </p>
        <SparkButton href="/contact" width={8}>
          Contact us
        </SparkButton>
      </div>
      <div className="sp-faq-section__main">
        <h2 className="sp-h2">Find the most common inquiries.</h2>
        <Faq />
      </div>
    </section>
  );
}

export function FooterCta() {
  return (
    <section className="sp-cta">
      <img className="sp-cta__bg" src="/spark/dots.webp" alt="" loading="lazy" />
      <div className="sp-cta__content">
        <img className="sp-cta__icon" src="/spark/app-icon.webp" alt="" width={72} height={70} loading="lazy" />
        <RevealHeading as="h1" className="sp-h1 sp-cta__title">
          Make Squarespace yours.
        </RevealHeading>
        <p>Unlock 100+ ways to make your site feel truly yours.</p>
        <SparkButton href={SIGN_UP_URL} variant="light">
          Get started for free
        </SparkButton>
        <p className="sp-small sp-cta__trial">Full access for 14 days. No credit card.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="sp-footer">
      <div className="sp-footer__top-row">
        <div className="sp-footer__brand">
          <h3 className="sp-h3">The ultimate design tool for Squarespace.</h3>
          <nav className="sp-socials" aria-label="Social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                <svg viewBox="15 15 34 34" aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </nav>
        </div>

        <div className="sp-footer__right">
          <div className="sp-footer__cols">
            {footerColumns.map((col) => (
              <div key={col.title} className="sp-footer__col">
                <span className="sp-footer__label">{col.title}</span>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="sp-underline">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* Mobile: the same columns collapse into accordions. */}
          <div className="sp-footer__accs">
            {footerColumns.map((col) => (
              <details key={col.title}>
                <summary>
                  {col.title}
                  <span className="sp-plus" aria-hidden="true" />
                </summary>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="sp-footer__label">Spark Plugin is committed to Positive Impact</p>
          <div className="sp-badges">
            {badges.map((b) => (
              <span key={b.src} style={{ width: b.width }}>
                <img src={b.src} alt={b.alt} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="sp-footer__bottom">
        <img className="sp-footer__logo" src="/spark/logo-large.webp" alt="Spark" loading="lazy" />
        <div className="sp-footer__legal sp-small">
          <p>© 2026 Spark Plugin AB</p>
          <a href="/privacy-policy" className="sp-underline">
            Privacy Policy
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
