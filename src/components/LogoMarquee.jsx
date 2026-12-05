import React from 'react';
import { MARQUEE_ITEMS } from '../data/lokalData';

export default function LogoMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Partners and Target Philippine Cities"
      className="overflow-hidden border-y border-black/[0.08] bg-[#FAF8F8] py-6"
    >
      <div className="animate-marquee items-center gap-12">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-12">
            <span className="whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#0B0D0E]/45 transition-colors hover:text-[#A30B1A]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]/65" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
