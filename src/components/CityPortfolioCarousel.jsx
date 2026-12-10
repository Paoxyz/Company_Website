import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { CITY_BENTO_ITEMS } from '../data/lokalData';

function CityPhotoCard({ item }) {
  const [src, setSrc] = useState(item.image);

  return (
    <article className="group relative flex h-[410px] w-[310px] shrink-0 flex-col justify-end overflow-hidden rounded-3xl bg-[#0B0D0E] p-6 text-white sm:w-[360px]">
      <img
        src={src}
        alt={item.city}
        onError={() => {
          if (src !== item.fallback) setSrc(item.fallback);
        }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E]/90 via-[#0B0D0E]/25 to-transparent"
      />
      <div className="relative z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
          <MapPin className="h-3 w-3 text-[#F5B7BD]" />
          {item.sector}
        </span>
        <h3 className="mt-3 text-2xl font-medium tracking-tight">{item.city}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-white/80">{item.caption}</p>
      </div>
    </article>
  );
}

export default function CityPortfolioCarousel() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(16);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setProgress(Math.min(100, Math.max(12, (el.scrollLeft / maxScroll) * 100)));
  };

  const slideBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section id="corridors" className="bg-[#FAF8F8] py-24 text-[#0B0D0E]">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C81E2E]">
              Zamboanga City Barangays
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.03em]">
              Authentic landmarks across
              <br />
              Zamboanga&apos;s barangays.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Scroll left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0B0D0E] transition-all hover:border-[#A30B1A] hover:bg-[#A30B1A] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Scroll right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0B0D0E] transition-all hover:border-[#A30B1A] hover:bg-[#A30B1A] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex gap-5 overflow-x-auto pb-4"
        >
          {CITY_BENTO_ITEMS.map((item) =>
            item.type === 'photo' ? (
              <CityPhotoCard key={item.id} item={item} />
            ) : (
              <article
                key={item.id}
                style={{ backgroundColor: item.bg }}
                className="flex h-[410px] w-[310px] shrink-0 flex-col justify-between rounded-3xl p-8 text-white sm:w-[360px]"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  {item.kicker}
                </span>
                <h3 className="text-2xl font-normal leading-snug tracking-[-0.02em]">
                  {item.title}
                </h3>
                <div className="border-t border-white/20 pt-5">
                  <p className="text-3xl font-semibold tracking-tight">{item.metric}</p>
                  <p className="mt-1 text-xs text-white/75">{item.metricLabel}</p>
                </div>
              </article>
            )
          )}
        </div>

        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full bg-[#A30B1A] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
