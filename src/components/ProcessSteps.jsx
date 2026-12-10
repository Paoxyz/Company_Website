import React, { useState } from 'react';
import { MapPin, Star, CheckCircle2 } from 'lucide-react';

const STEP_PHOTOS = [
  {
    primary:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Zamboanga_City_Hall_front_(NS_Valderosa,_Zamboanga_City;_04-18-2024).jpg?width=1000',
    fallback:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Paseo_del_Mar-_Zamboanga_City.JPG?width=1000',
    alt: 'Zamboanga City Hall in Barangay Zone IV',
  },
  {
    primary:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Fort_Pilar_Paseo_Del_Mar_bay_view_sunrise_(NS_Valderosa,_Zamboanga_City;_10-11-2023).jpg?width=1000',
    fallback:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Paseo_del_Mar-_Zamboanga_City.JPG?width=1000',
    alt: 'Paseo del Mar waterfront in Zamboanga City',
  },
  {
    primary:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sta._Cruz_Sand_Bar.jpg?width=1000',
    fallback:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Isla_Great_Santa_Cruz.JPG?width=1000',
    alt: 'Great Santa Cruz Island pink sandbar in Barangay Santa Cruz',
  },
];

function StepImage({ photo, badge }) {
  const [src, setSrc] = useState(photo.primary);
  return (
    <div className="relative mb-6 h-52 w-full overflow-hidden rounded-2xl bg-[#121110]">
      <img
        src={src}
        alt={photo.alt}
        onError={() => {
          if (src !== photo.fallback) setSrc(photo.fallback);
        }}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
      <div className="absolute inset-x-4 bottom-4">{badge}</div>
    </div>
  );
}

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
            Choose a Philippine destination, filter verified local vendors, and discover authentic
            experiences without hours of fragmented research.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Step 1 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <StepImage
              photo={STEP_PHOTOS[0]}
              badge={
                <div className="flex flex-wrap gap-1.5">
                  {['Zamboanga City', 'Dipolog', 'Dapitan'].map((city, idx) => (
                    <span
                      key={city}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md ${
                        idx === 0
                          ? 'bg-[#A30B1A] text-white'
                          : 'border border-white/25 bg-black/40 text-white'
                      }`}
                    >
                      <MapPin className="h-2.5 w-2.5" />
                      {city}
                    </span>
                  ))}
                </div>
              }
            />
            <h3 className="text-base font-semibold">1. Pick your destination</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Browse verified hubs starting in Zamboanga City and expanding regionally.
            </p>
          </article>

          {/* Step 2 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <StepImage
              photo={STEP_PHOTOS[1]}
              badge={
                <div className="flex items-center justify-between rounded-xl border border-white/20 bg-black/55 px-3 py-2 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold">Bayside Seafood House</p>
                    <p className="text-[10px] text-white/75">Paseo del Mar • Verified Local</p>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#F5B7BD]">
                    <Star className="h-3 w-3 fill-[#C81E2E] text-[#C81E2E]" /> 4.9
                  </span>
                </div>
              }
            />
            <h3 className="text-base font-semibold">2. Discover trusted vendors</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Filter authentic food spots, homestays, attractions, and local guides.
            </p>
          </article>

          {/* Step 3 */}
          <article className="group rounded-3xl border border-black/[0.07] bg-[#F7F6F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2E]/40 hover:shadow-xl">
            <StepImage
              photo={STEP_PHOTOS[2]}
              badge={
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#C81E2E]" />
                  Direct Local Experience • Free Discovery
                </span>
              }
            />
            <h3 className="text-base font-semibold">3. Travel stress-free</h3>
            <p className="mt-1 text-xs leading-relaxed text-black/55">
              Enjoy authentic culture over tourist traps while supporting small local businesses.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
