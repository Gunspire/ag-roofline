import React from "react";

import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";

export function ServiceAreaSection() {
  return (
    <section className="bg-white py-16 lg:py-20" id="areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeading subtitle="Service Area">Across the UK</SectionHeading>

            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              We cover major towns and cities nationwide. If you’re not listed below, send your
              postcode — we’ll confirm availability quickly.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                {
                  title: "England",
                  items: ["London", "Birmingham", "Manchester", "Leeds", "Liverpool", "Sheffield"],
                },
                {
                  title: "Scotland / Wales / NI",
                  items: ["Glasgow", "Edinburgh", "Cardiff", "Swansea", "Belfast", "Derry/Londonderry"],
                },
              ].map((block) => (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
                >
                  <p className="font-bold text-slate-900">{block.title}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {block.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--ag-blue)]/80" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#contact" variant="brand">
                Check Availability
              </Button>
              <Button
                variant="outline"
                as="a"
                href="tel:07388841807"
                className="border-[var(--ag-blue)] text-[var(--ag-blue)] hover:bg-[var(--ag-blue)]/10"
              >
                Call 07388 841807
              </Button>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <div className="aspect-square relative">
                <iframe
                  title="Service area map (United Kingdom)"
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=United%20Kingdom&z=5&output=embed"
                />

                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ag-blue)]/80 bg-[var(--ag-blue)]/10 shadow-[0_0_0_8px_rgba(11,78,162,0.10)]"
                  style={{ width: "72%", height: "72%" }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
