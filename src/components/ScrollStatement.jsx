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
  const darkLayerRef = useRef(null);
  const glowRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Silky GPU-composited white-to-obsidian crossfade as user scrolls through
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'center 42%',
          scrub: 1.25,
        },
      });

      tl.fromTo(
        darkLayerRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'power1.inOut', duration: 1 },
        0
      )
        .fromTo(
          glowRef.current,
          { opacity: 0 },
          { opacity: 0.85, ease: 'power1.inOut', duration: 1 },
          0.15
        )
        .fromTo(
          contentRef.current,
          { color: '#0B0D0E' },
          { color: '#FFFFFF', ease: 'power1.inOut', duration: 1 },
          0
        );

      // Smooth staggered reveal of the 5 pillar cards
      gsap.fromTo(
        '.pillar-card-item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pillar-grid-wrap',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden bg-white py-28"
    >
      {/* GPU-Accelerated Dark Obsidian Crossfade Layer */}
      <div
        ref={darkLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#0B0D0E] opacity-0 will-change-[opacity]"
      />

      {/* Subtle Crimson Bottom Horizon Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-64 opacity-0 will-change-[opacity]"
        style={{
          background:
            'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(185,20,36,0.22), transparent 72%)',
        }}
      />

      <div ref={contentRef} className="relative z-10 mx-auto w-[92%] max-w-6xl text-[#0B0D0E]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-2xl font-normal leading-[1.28] tracking-[-0.03em] sm:text-4xl lg:text-[2.85rem]">
            LokalLedger introduces a new way for travelers to discover authentic local culture
            through verified, map-based discovery while giving small tourism businesses real digital
            visibility.
          </p>
          <div className="mt-7 inline-flex items-center gap-2 text-xs font-medium tracking-wide opacity-65">
            <span>Scroll to explore</span>
            <span className="h-2.5 w-2.5 rounded-sm bg-[#C81E2E] shadow-[0_0_12px_#C81E2E]" />
          </div>
        </div>

        {/* 5-Item Icon Feature Grid Revealed Underneath */}
        <div className="pillar-grid-wrap mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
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
