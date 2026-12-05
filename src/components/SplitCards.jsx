import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Store } from 'lucide-react';

export default function SplitCards() {
  const [expanded, setExpanded] = useState('travelers');

  return (
    <section className="bg-white py-24 text-[#0B0D0E]">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.03em]">
            Built for different
            <br />
            types of <span className="text-black/40">explorers</span>
          </h2>
          <p className="max-w-sm text-sm text-black/55">
            Dual-sided marketplace design tailored for both independent travelers and local tourism
            entrepreneurs.
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:min-h-[400px] lg:flex-row">
          {/* Dark Obsidian Card */}
          <article
            onMouseEnter={() => setExpanded('travelers')}
            onClick={() => setExpanded('travelers')}
            className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#0B0D0E] p-8 text-white transition-all duration-500 ${
              expanded === 'travelers' ? 'lg:flex-[1.55]' : 'lg:flex-1'
            }`}
            style={{
              backgroundImage:
                'radial-gradient(circle at 85% 100%, rgba(185,20,36,0.28), transparent 55%)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C81E2E]">
                <Compass className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/40" />
            </div>

            <div className="mt-14 pr-12">
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">
                Independent Travelers &amp; Families
              </h3>
              <p className="mt-3 max-w-md text-sm text-white/70">
                Young explorers (18–35) and group travelers looking for reliable, authentic ways to
                plan memorable Philippine trips without tourist traps.
              </p>

              <ul
                className={`mt-5 space-y-2 text-xs text-white/80 transition-all duration-300 ${
                  expanded === 'travelers' ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 lg:overflow-hidden'
                }`}
              >
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Free consolidated interactive discovery map
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Verified local food spots, stays, and cultural tours
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Fast itinerary building for stress-free vacations
                </li>
              </ul>
            </div>

            <a
              href="#directory"
              aria-label="Explore as Traveler"
              className="absolute right-6 bottom-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#A30B1A] text-white transition-transform hover:scale-105"
            >
              <ArrowRight className="h-5 w-5" />
            </a>
          </article>

          {/* Soft Cream/White Card */}
          <article
            onMouseEnter={() => setExpanded('vendors')}
            onClick={() => setExpanded('vendors')}
            className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-[#FFFFFF] via-[#FDF4F5] to-[#F9E6E8] p-8 text-[#0B0D0E] transition-all duration-500 ${
              expanded === 'vendors' ? 'lg:flex-[1.55]' : 'lg:flex-1'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E2E]/15 text-[#A30B1A]">
                <Store className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-black/40" />
            </div>

            <div className="mt-14 pr-12">
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">
                Local Vendors &amp; Small Businesses
              </h3>
              <p className="mt-3 max-w-md text-sm text-black/65">
                Neighborhood restaurants, family homestays, local boatmen, and artisans gaining real
                digital visibility without high fees.
              </p>

              <ul
                className={`mt-5 space-y-2 text-xs text-black/75 transition-all duration-300 ${
                  expanded === 'vendors' ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 lg:overflow-hidden'
                }`}
              >
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Accessible Vendor Portal powered by open-source tools
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Fair, transparent commission-based marketplace model
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
                  Direct reach to domestic &amp; regional tourists
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              aria-label="Join as Vendor"
              className="absolute right-6 bottom-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0D0E] text-white transition-transform hover:scale-105 hover:bg-[#A30B1A] hover:text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
