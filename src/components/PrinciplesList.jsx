import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRINCIPLES_ROWS } from '../data/lokalData';

export default function PrinciplesList() {
  const [hovered, setHovered] = useState(0);

  return (
    <section id="principles" className="bg-white py-24 text-[#0B0D0E]">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C81E2E]">
              Core Platform Principles
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.03em]">
              Aligned. Flexible.
              <br />
              Built for Local Operators.
            </h2>
          </div>

          <a
            href="#corridors"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-xs font-semibold text-[#0B0D0E] transition-all hover:border-[#A30B1A] hover:bg-[#A30B1A] hover:text-white"
          >
            <span>Discover more</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {PRINCIPLES_ROWS.map((item, idx) => {
            const isHovered = hovered === idx;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setHovered(idx)}
                onClick={() => setHovered(idx)}
                className={`my-1 grid cursor-pointer grid-cols-1 items-center gap-4 rounded-2xl px-5 py-7 transition-all duration-300 md:grid-cols-[80px_1.1fr_1.4fr_auto] ${
                  isHovered
                    ? 'bg-[#FDF2F3] text-[#0B0D0E] shadow-sm'
                    : 'bg-transparent hover:bg-[#FAF7F7]'
                }`}
              >
                <span
                  className={`text-sm font-semibold tracking-wider transition-colors ${
                    isHovered ? 'text-[#A30B1A]' : 'text-black/35'
                  }`}
                >
                  {item.num}
                </span>

                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em]">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-black/60">{item.summary}</p>

                <span
                  className={`inline-flex w-fit items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    isHovered
                      ? 'bg-[#A30B1A] text-white'
                      : 'border border-black/10 bg-white text-black/60'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
