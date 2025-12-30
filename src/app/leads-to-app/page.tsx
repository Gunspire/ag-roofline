import type { Metadata } from "next";
import React from "react";

import { AgFooter } from "../../sections/brand/AgFooter";
import { AgHeader } from "../../sections/brand/AgHeader";
import { LeadsToAppSection } from "../../sections/LeadsToAppSection";

export const metadata: Metadata = {
  title: "Leads to App | AG Roof Line",
  description: "Demo: website form submissions delivered instantly to your phone via our agency app.",
};

export default function LeadsToAppPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <AgHeader />
      <main>
        <LeadsToAppSection />
      </main>
      <AgFooter />
    </div>
  );
}


