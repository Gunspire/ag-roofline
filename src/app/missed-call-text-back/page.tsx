import type { Metadata } from "next";
import React from "react";

import { AgFooter } from "../../sections/brand/AgFooter";
import { AgHeader } from "../../sections/brand/AgHeader";
import { MissedCallTextBackSection } from "../../sections/MissedCallTextBackSection";

export const metadata: Metadata = {
  title: "Missed Call Text-Back | AG Roof Line",
  description: "Demo: automatically text customers back when you miss their call.",
};

export default function MissedCallTextBackPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <AgHeader />
      <main>
        <MissedCallTextBackSection />
      </main>
      <AgFooter />
    </div>
  );
}


