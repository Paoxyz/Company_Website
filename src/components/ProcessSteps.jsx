import React from 'react';
import { MapPin, Star, CheckCircle2 } from 'lucide-react';

export default function ProcessSteps() {
  return (
    <section className="bg-white py-24 text-[#0B0D0E]">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C81E2E]">
            Simple Workflow
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
            Start exploring in minutes
          </h2>
          <p className="mt-3 text-sm sm:text-base text-black/55">
            Choose a Philippine destination, filter verified local vendors, and organize your
            itinerary without hours of fragmented research.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Step 1 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <div className="mb-6 flex h-52 flex-col items-center justify-center rounded-2xl border border-black/[0.05] bg-gradient-to-br from-white via-[#FDF4F5] to-[#F3EFEA] p-5">
              <div className="flex flex-wrap justify-center gap-2">
                {['Zamboanga City', 'Dipolog', 'Dapitan', 'Pagadian'].map((city, idx) => (
                  <span
                    key={city}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      idx === 0
                        ? 'bg-[#0B0D0E] text-white shadow-md'
                        : 'border border-black/10 bg-white text-black/65'
                    }`}
                  >
                    <MapPin className="h-3 w-3 text-[#C81E2E]" />
                    {city}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[11px] font-medium text-black/45">
                Phase 1–3 Zamboanga Peninsula Rollout
              </p>
            </div>
            <h3 className="text-base font-semibold">1. Pick your destination</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Browse verified hubs starting in Zamboanga City and expanding regionally.
            </p>
          </article>

          {/* Step 2 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <div className="mb-6 flex h-52 items-center justify-center rounded-2xl border border-black/[0.05] bg-white p-5">
              <div className="w-full rounded-2xl border border-black/10 bg-[#FCFBF9] p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <strong className="text-sm font-semibold">Vinta Sunset Cruise</strong>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C81E2E]">
                    <Star className="h-3.5 w-3.5 fill-[#C81E2E]" /> 4.9
                  </span>
                </div>
                <p className="mt-1 text-xs text-black/50">Paseo del Mar, Zamboanga City</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0D0E] px-2.5 py-1 text-[10px] font-semibold text-white">
                    <CheckCircle2 className="h-3 w-3 text-[#C81E2E]" /> Verified Local
                  </span>
                  <span className="rounded-full bg-[#FAE6E8] px-2.5 py-1 text-[10px] font-semibold text-[#A30B1A]">
                    Activities
                  </span>
                </div>
              </div>
            </div>
            <h3 className="text-base font-semibold">2. Discover trusted vendors</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Filter authentic food spots, homestays, attractions, and local guides.
            </p>
          </article>

          {/* Step 3 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <div className="mb-6 flex h-52 items-center justify-center rounded-2xl border border-black/[0.05] bg-white p-5">
              <div className="w-full rounded-2xl border border-black/10 bg-[#0B0D0E] p-4 text-white shadow-lg">
                <div className="flex items-center justify-between text-[11px] text-white/55">
                  <span>Connected Itinerary</span>
                  <span className="rounded-full bg-[#C81E2E]/20 px-2 py-0.5 font-semibold text-[#C81E2E]">
                    Free
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <strong className="text-2xl font-semibold">4 Stops</strong>
                  <span className="text-xs text-white/60">100% Verified</span>
                </div>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-[#C81E2E]" />
                </div>
              </div>
            </div>
            <h3 className="text-base font-semibold">3. Travel stress-free</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Save spots into one clean itinerary and directly support local hosts.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
