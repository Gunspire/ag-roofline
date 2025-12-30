import React from "react";
import type { Metadata } from "next";

import { Reveal } from "../components/Reveal";
import { BeforeAfterSection } from "../sections/BeforeAfterSection";
import { BottomCtaSection } from "../sections/BottomCtaSection";
import { ChatWidget } from "../sections/ChatWidget";
import { CtaBand } from "../sections/CtaBand";
import { FaqSection } from "../sections/FaqSection";
import { GallerySection } from "../sections/GallerySection";
import { HeroSection } from "../sections/HeroSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { ReviewsSection } from "../sections/ReviewsSection";
import { ServiceAreaSection } from "../sections/ServiceAreaSection";
import { ServicesSection } from "../sections/ServicesSection";
import { TrustStrip } from "../sections/TrustStrip";
import { WhyChooseUs } from "../sections/WhyChooseUs";
import { HomeFooter } from "../sections/home/HomeFooter";
import { HomeHeader } from "../sections/home/HomeHeader";

export const metadata: Metadata = {
  title: "AG Roof Line | Roofing Services",
  description:
    "AG Roof Line provides roofing services including repairs, new roofs, flat roofing, and emergency call-outs. Get a fast, no-obligation quote.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <HomeHeader />
      <HeroSection />
      <Reveal>
        <TrustStrip />
      </Reveal>
      <Reveal>
        <WhyChooseUs />
      </Reveal>
      <Reveal>
        <ServicesSection />
      </Reveal>
      <Reveal>
        <BeforeAfterSection />
      </Reveal>
      <Reveal>
        <ProjectsSection />
      </Reveal>
      <Reveal>
        <ReviewsSection />
      </Reveal>
      <Reveal>
        <GallerySection />
      </Reveal>
      <Reveal>
        <FaqSection />
      </Reveal>
      <Reveal>
        <CtaBand />
      </Reveal>
      <Reveal>
        <ServiceAreaSection />
      </Reveal>
      <Reveal>
        <BottomCtaSection />
      </Reveal>
      <Reveal>
        <HomeFooter />
      </Reveal>
      <ChatWidget />
    </div>
  );
}
