import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Map, CalendarCheck, ShieldCheck, Globe, Users } from 'lucide-react';
import { PILLAR_FEATURES } from '../data/lokalData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Map,
  CalendarCheck,
  ShieldCheck,
  Globe,
  Users,
};

export default function ScrollStatement() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          scrub: 0.8,
          pin: true,
        },
      });

      tl.fromTo(
        sectionRef.current,
        { backgroundColor: '#FFFFFF', color: '#0B0D0E' },
        { backgroundColor: '#0B0D0E', color: '#FFFFFF', duration: 1 },
        0
      )
        .fromTo(
          textRef.current,
          { opacity: 0.35, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.1
        )
        .fromTo(
          '.pillar-card-item',
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 },
          0.45
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white py-20 text-[#0B0D0E]"
    >
      {/* Subtle bottom warm glow visible once transitioned to dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(185,20,36,0.18), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-[92%] max-w-6xl">
        <div ref={textRef} className="mx-auto max-w-4xl text-center">
          <p className="text-2xl font-normal leading-[1.28] tracking-[-0.03em] sm:text-4xl lg:text-[2.85rem]">
            LokalLedger introduces a new way for travelers to discover authentic local culture
            through verified, map-based itineraries while giving small tourism businesses real
            digital visibility.
          </p>
          <div className="mt-7 inline-flex items-center gap-2 text-xs font-medium tracking-wide opacity-65">
            <span>Scroll to explore</span>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#C81E2E] shadow-[0_0_12px_#C81E2E]" />
          </div>
        </div>

        {/* 5-Item Icon Feature Grid Revealed Underneath */}
        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {PILLAR_FEATURES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Map;
            return (
              <div
                key={item.id}
                className="pillar-card-item rounded-2xl border border-current/10 bg-current/[0.03] p-5 text-center backdrop-blur-sm"
              >
                <div className="mx-auto mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C81E2E]/30 bg-[#C81E2E]/10 text-[#C81E2E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed opacity-65">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
