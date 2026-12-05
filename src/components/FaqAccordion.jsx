import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/lokalData';

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="bg-white py-24 text-[#0B0D0E]">
      <div className="mx-auto grid w-[92%] max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Sticky Left Column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C81E2E]">
            Support &amp; Details
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-medium leading-[1.12] tracking-[-0.03em]">
            Frequently Asked
            <br />
            Questions
          </h2>
          <p className="mt-4 max-w-sm text-sm text-black/55">
            Everything you need to know about LokalLedger, vendor onboarding, and our Zamboanga City
            rollout.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex rounded-full bg-[#0B0D0E] px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-[#A30B1A] hover:text-white"
          >
            Contact WonderFilled
          </a>
        </div>

        {/* Right Accordion Rows */}
        <div className="divide-y divide-black/10 border-t border-black/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-base sm:text-lg font-medium text-[#0B0D0E]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#C81E2E] bg-[#C81E2E] text-white'
                        : 'border-black/15 text-black/60'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-10 text-sm leading-relaxed text-black/60">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
