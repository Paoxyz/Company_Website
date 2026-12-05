import React, { useState } from 'react';
import { ArrowRight, Check, MapPin, Star } from 'lucide-react';
import { VENDOR_LISTINGS } from '../data/lokalData';

const CITIES = ['all', 'Zamboanga City', 'Dipolog', 'Dapitan', 'Pagadian'];

export default function MetricsTable({ activeCity, onSelectCity, savedIds, onToggleSave }) {
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCity === 'all'
      ? VENDOR_LISTINGS
      : VENDOR_LISTINGS.filter((item) => item.city === activeCity);

  const visibleRows = showAll ? filtered : filtered.slice(0, 4);

  return (
    <section id="directory" className="bg-white py-24 text-[#0B0D0E]">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="rounded-[28px] border border-black/[0.07] bg-white p-6 sm:p-10 shadow-[0_24px_70px_rgba(11,13,14,0.06)]">
          {/* Header & City Filter Pills */}
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C81E2E]">
                Interactive Directory
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0B0D0E]">
                Local Discovery Infrastructure
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => onSelectCity(city)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    activeCity === city
                      ? 'bg-[#0B0D0E] text-white'
                      : 'border border-black/10 bg-white text-[#5B6066] hover:border-[#C81E2E] hover:text-[#0B0D0E]'
                  }`}
                >
                  {city === 'all' ? 'All Cities' : city.replace(' City', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Table Header */}
          <div className="hidden grid-cols-[2.2fr_1fr_1.2fr_0.8fr_52px] items-center gap-4 border-y border-black/10 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black/45 md:grid">
            <span>Local Vendor</span>
            <span>Category</span>
            <span>Destination</span>
            <span>Rating</span>
            <span className="text-right">Save</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-black/[0.06]">
            {visibleRows.map((vendor) => {
              const isSaved = savedIds.includes(vendor.id);
              return (
                <div
                  key={vendor.id}
                  onClick={() => onToggleSave(vendor)}
                  className="group grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4 rounded-2xl px-4 py-4 transition-all duration-200 hover:bg-[#FDF2F3] md:grid-cols-[2.2fr_1fr_1.2fr_0.8fr_52px]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C81E2E]/25 bg-[#FDF2F3] text-sm font-bold text-[#A30B1A]">
                      {vendor.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm sm:text-base font-semibold text-[#0B0D0E]">
                          {vendor.name}
                        </p>
                        <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-black/65">
                          {vendor.status}
                        </span>
                      </div>
                      <p className="text-xs text-black/55">{vendor.subtitle}</p>
                    </div>
                  </div>

                  <div className="hidden md:block">
                    <span className="inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-[#0B0D0E]">
                      {vendor.category}
                    </span>
                  </div>

                  <div className="hidden items-center gap-1.5 text-sm text-black/65 md:flex">
                    <MapPin className="h-3.5 w-3.5 text-[#C81E2E]" />
                    <span>{vendor.city}</span>
                  </div>

                  <div className="hidden items-center gap-1 text-sm font-semibold text-[#0B0D0E] md:flex">
                    <Star className="h-3.5 w-3.5 fill-[#C81E2E] text-[#C81E2E]" />
                    <span>{vendor.rating}</span>
                  </div>

                  <div className="flex justify-end">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                        isSaved
                          ? 'border-[#C81E2E] bg-[#C81E2E] text-white'
                          : 'border-black/15 bg-white text-[#0B0D0E] group-hover:border-[#C81E2E] group-hover:bg-[#C81E2E] group-hover:text-white'
                      }`}
                    >
                      {isSaved ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer CTA */}
          {filtered.length > 4 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="rounded-full bg-[#0B0D0E] px-7 py-3 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-[#A30B1A] hover:text-white"
              >
                {showAll ? 'Show Fewer Listings' : `View All Listings (${filtered.length})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
