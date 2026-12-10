import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Landmark, Compass } from 'lucide-react';
import { CAROUSEL_CARDS, PARTNER_BRANDS } from '../data/lokalData';

export default function FeatureCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + CAROUSEL_CARDS.length) % CAROUSEL_CARDS.length);
  const next = () => setActiveIdx((i) => (i + 1) % CAROUSEL_CARDS.length);

  return (
    <>
      {/* Dark Interactive Carousel Section */}
      <section className="bg-[#0B0D0E] py-28 text-white">
        <div className="mx-auto w-[92%] max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C81E2E]">
              Platform Architecture
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.03em]">
              Community-grade infrastructure
              <br />
              for authentic local travel
            </h2>
            <p className="mt-3 text-sm text-white/60">
              Every module is designed to connect curious explorers with hardworking small vendors.
            </p>
          </div>

          {/* 5-Card Horizontal Slider Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAROUSEL_CARDS.map((card, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={card.num}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex min-h-[250px] cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? '-translate-y-2 border-white bg-white text-[#0B0D0E] shadow-[0_24px_50px_rgba(0,0,0,0.45)]'
                      : 'border-white/10 bg-white/[0.04] text-white/75 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                      isActive
                        ? 'bg-[#A30B1A] text-white'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {card.num}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold">{card.title}</h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isActive ? 'text-black/65' : 'text-white/55'
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Prev / Next Pill Buttons */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-[#C81E2E] hover:bg-[#A30B1A] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-[#C81E2E] hover:bg-[#A30B1A] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Crisp White Partner & Architectural Framing Section */}
      <section className="border-b border-black/[0.07] bg-white py-24 text-[#0B0D0E]">
        <div className="mx-auto w-[92%] max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[180px_1fr_180px]">
            {/* Left Floating Architectural Photo Card */}
            <div className="relative hidden h-48 overflow-hidden rounded-2xl border border-black/10 bg-[#0B0D0E] text-white shadow-md md:flex md:flex-col md:justify-end p-4">
              <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Fort_Pilar_(2008).jpg?width=800"
                alt="Fort Pilar in Barangay Rio Hondo, Zamboanga City"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Fort_Pilar_Altar_of_the_Shrine.jpg?width=800';
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10">
                <Landmark className="mb-1.5 h-4 w-4 text-[#F5B7BD]" />
                <p className="text-xs font-semibold">Fort Pilar</p>
                <p className="text-[11px] text-white/75">Brgy. Rio Hondo</p>
              </div>
            </div>

            {/* Center Statement */}
            <div className="text-center">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C81E2E] mb-4" />
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em]">
                Rooted in Zamboanga &amp;
                <br />
                Validated at WMSU
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-black/55">
                Developed at Western Mindanao State University (Brgy. Baliwasan) under the Wadhwani
                Foundation Venture Viability program.
              </p>
            </div>

            {/* Right Floating Architectural Photo Card */}
            <div className="relative hidden h-48 overflow-hidden rounded-2xl border border-black/10 bg-[#0B0D0E] text-white shadow-md md:flex md:flex-col md:justify-end p-4">
              <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Western_Mindanao_State_University_College_of_Teacher_Education_(Normal_Road,_Baliwasan,_Zamboanga_City;_10-06-2023).jpg?width=800"
                alt="Western Mindanao State University in Barangay Baliwasan, Zamboanga City"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Zamboanga_City_Hall_front_(NS_Valderosa,_Zamboanga_City;_04-18-2024).jpg?width=800';
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10">
                <Compass className="mb-1.5 h-4 w-4 text-[#F5B7BD]" />
                <p className="text-xs font-semibold">WMSU Campus</p>
                <p className="text-[11px] text-white/75">Brgy. Baliwasan</p>
              </div>
            </div>
          </div>

          {/* Clean Monochrome Partner Logo Bar */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-black/[0.07] pt-10">
            {PARTNER_BRANDS.map((brand) => (
              <span
                key={brand}
                className="text-sm font-semibold tracking-tight text-black/45 transition-colors hover:text-[#0B0D0E]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
