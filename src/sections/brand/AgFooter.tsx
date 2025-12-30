import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { HomeLogo } from "../../components/HomeLogo";

export function AgFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <HomeLogo className="h-[112px] sm:h-[132px]" />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              AG Roof Line — professional roofing services with tidy workmanship, clear communication,
              and written guarantees.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/quote" className="hover:text-[var(--ag-blue)] transition-colors">
                  Quote Builder
                </a>
              </li>
              <li>
                <a href="/review" className="hover:text-[var(--ag-blue)] transition-colors">
                  Leave a Review
                </a>
              </li>
              <li>
                <a href="/missed-call-text-back" className="hover:text-[var(--ag-blue)] transition-colors">
                  Missed Call Text‑Back
                </a>
              </li>
              <li>
                <a href="/leads-to-app" className="hover:text-[var(--ag-blue)] transition-colors">
                  Leads to App
                </a>
              </li>
              <li>
                <a href="/seo-content" className="hover:text-[var(--ag-blue)] transition-colors">
                  SEO + Content
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Serving the UK
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />{" "}
                <a className="hover:text-white" href="tel:07388841807">
                  07388 841807
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />{" "}
                <a className="hover:text-white" href="mailto:agroofline7@gmail.com">
                  agroofline7@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> Mon-Fri: 8am - 6pm
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-white">
                  Get a quote
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} AG Roof Line. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


