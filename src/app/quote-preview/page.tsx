import type { Metadata } from "next";
import React from "react";

import { QuotePreview } from "../../components/QuotePreview";
import { AgHeader } from "../../sections/brand/AgHeader";
import { AgFooter } from "../../sections/brand/AgFooter";

export const metadata: Metadata = {
  title: "Quote Preview | AG Roof Line",
  description: "Preview and print a quote PDF for AG Roof Line.",
};

export default function QuotePreviewPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <AgHeader />
      <main>
        <QuotePreview />
      </main>
      <AgFooter />
    </div>
  );
}


