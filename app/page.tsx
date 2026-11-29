import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CookieBanner } from "./components/spark/CookieBanner";
import { Header } from "./components/spark/Header";
import { Hero } from "./components/spark/Hero";
import { MirrorFrame } from "./components/spark/mirror-frame";
import {
  AiSection,
  BenefitsSection,
  FeaturesSection,
  Footer,
  FooterCta,
  LovedSection,
  TestimonialMarquee,
  ToolkitSection,
} from "./components/spark/sections";
import "./components/spark/base.css";
import "./components/spark/spark.css";

const inter = Inter({ variable: "--font-spark", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spark Plugin",
  description:
    "The code-free way to get a stunning website, with 100+ one-click customizations.",
};

export default function LandingPage() {
  return (
    <div className={`sp-root ${inter.variable}`}>
      <noscript>
        <style>{`[data-intro],.sp-intro__svg{opacity:1!important}`}</style>
      </noscript>
      <Header />
      <main id="page">
        <Hero />
        <ToolkitSection />
        <AiSection />
        <FeaturesSection />
        <BenefitsSection />
        <LovedSection />
        <TestimonialMarquee />
      </main>
      <MirrorFrame />
      <FooterCta />
      <Footer />
      <CookieBanner />
    </div>
  );
}
