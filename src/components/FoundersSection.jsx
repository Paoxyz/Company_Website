import React from 'react';
import { Linkedin, ArrowUpRight } from 'lucide-react';
import { FOUNDERS_DATA } from '../data/lokalData';

export default function FoundersSection() {
  return (
    <section
      id="founders"
      className="border-t border-white/10 bg-[#0B0D0E] py-28 text-white"
    >
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C81E2E]">
              The Team Behind WonderFilled
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-normal tracking-[-0.03em]">
              Meet Our Founders &amp; CSE Team
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/60">
            Three technology-driven Computer Science &amp; Engineering founders from Western
            Mindanao State University building LokalLedger.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {FOUNDERS_DATA.map((founder) => (
            <article
              key={founder.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#121517] transition-all duration-300 hover:border-[#C81E2E]/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              {/* Portrait Frame with Subtle Hover Zoom */}
              <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-gradient-to-br from-[#1A1D20] to-[#111315]">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121517] to-transparent"
                />
              </div>

              {/* Founder Info + LinkedIn Pill + Structured Highlights */}
              <div className="flex flex-1 flex-col p-6 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#C81E2E]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F5B7BD]">
                      Co-Founder &bull; CSE
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                      {founder.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-white/75">{founder.role}</p>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/85 transition-colors hover:border-[#C81E2E] hover:bg-[#A30B1A] hover:text-white"
                    aria-label={`Connect with ${founder.name}`}
                  >
                    <Linkedin className="h-3 w-3" />
                    <span>Connect</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                {founder.highlights && (
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
                    {founder.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2E]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
