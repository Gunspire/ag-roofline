import React from "react";

import { Button } from "../components/Button";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-10 lg:py-12">
      <div className="absolute inset-0">
        <img src="/hero-2.png" alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[color:var(--ag-blue-dark)]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--ag-blue-dark)]/70 via-[color:var(--ag-blue)]/55 to-[color:var(--ag-blue-dark)]/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need a Roofer You Can Trust?</h2>
        <p className="text-slate-100/90 text-base md:text-lg mb-6 max-w-2xl mx-auto">
          {"Don't let a small leak turn into a big problem. Contact our expert team today for a free inspection."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="brand" size="md" as="a" href="#contact">
            Get a Free Quote
          </Button>
          <Button
            variant="outline"
            size="md"
            className="border-white text-white hover:bg-white/10"
            as="a"
            href="tel:07388841807"
          >
            Call 07388 841807
          </Button>
        </div>
      </div>
    </section>
  );
}
