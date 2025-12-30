import type { Metadata } from "next";
import React from "react";

import { AgFooter } from "../../sections/brand/AgFooter";
import { AgHeader } from "../../sections/brand/AgHeader";
import { SeoContentSection } from "../../sections/SeoContentSection";

export const metadata: Metadata = {
  title: "SEO + Content | AG Roof Line",
  description: "Demo: on‑page SEO and content that helps Google understand your services and rank you higher.",
};

export default function SeoContentPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <AgHeader />
      <main>
        <SeoContentSection />
      </main>
      <AgFooter />
    </div>
  );
}


