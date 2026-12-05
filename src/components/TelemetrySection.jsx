import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STRATEGY_CARDS } from '../data/lokalData';

gsap.registerPlugin(ScrollTrigger);

function TerrainWaves() {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(18, 9, 54, 24);
    geo.rotateX(-Math.PI / 2.4);
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.45 + t * 0.65) * 0.45 + Math.cos(y * 0.6 + t * 0.45) * 0.3;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -1.2, -1]}>
      <meshBasicMaterial color="#C81E2E" wireframe transparent opacity={0.14} />
    </mesh>
  );
}

export default function TelemetrySection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [counts, setCounts] = useState({ tam: 0, cagr: 0, som: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const proxy = { tam: 0, cagr: 0, som: 0 };
      gsap.to(proxy, {
        tam: 3.26,
        cagr: 9.7,
        som: 25000,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
        onUpdate: () => {
          setCounts({
            tam: proxy.tam,
            cagr: proxy.cagr,
            som: Math.round(proxy.som),
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="telemetry"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0D0E] py-28 text-white"
    >
      {/* 3D Animated Terrain Wave Lines Background */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
        <Canvas camera={{ position: [0, 2.2, 6.2], fov: 45 }} dpr={[1, 1.5]}>
          <TerrainWaves />
        </Canvas>
      </div>

      <div className="relative z-10 mx-auto w-[92%] max-w-6xl">
        {/* Top Row: Title + Animated Big Telemetry Stat */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C81E2E]">
              Market Viability &amp; Strategy
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.03em]">
              Travel infrastructure built
              <br />
              for authentic performance
            </h2>
            <p className="mt-3 max-w-lg text-sm text-white/60">
              Backed by PSA Philippine Tourism Satellite Account research—connecting domestic
              travelers directly with small tourism businesses.
            </p>
          </div>

          <div className="md:text-right">
            <span className="block text-5xl sm:text-6xl font-medium tracking-[-0.03em] text-white">
              {counts.cagr.toFixed(1)}%
            </span>
            <span className="text-xs uppercase tracking-[0.14em] text-[#C81E2E]">
              Annual Market CAGR
            </span>
          </div>
        </div>

        {/* KPI Bar */}
        <div className="my-10 flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div>
              <strong className="block text-2xl sm:text-3xl font-medium">
                ₱{counts.tam.toFixed(2)}T
              </strong>
              <span className="text-xs text-white/55">PH Domestic Tourism TAM</span>
            </div>
            <div className="hidden h-8 w-px bg-white/15 sm:block" />
            <div>
              <strong className="block text-2xl sm:text-3xl font-medium">
                {counts.som.toLocaleString()}+
              </strong>
              <span className="text-xs text-white/55">Target Early Travelers (SOM)</span>
            </div>
            <div className="hidden h-8 w-px bg-white/15 sm:block" />
            <div>
              <strong className="block text-2xl sm:text-3xl font-medium">100%</strong>
              <span className="text-xs text-white/55">Free for Travelers</span>
            </div>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-[#A30B1A] px-6 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#C81E2E]"
          >
            Partner With Us
          </a>
        </div>

        {/* 4-Column Numbered Card Grid (01 to 04) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STRATEGY_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={card.num}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`flex min-h-[235px] cursor-pointer flex-col justify-between rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'border-[#C81E2E]/60 bg-white/[0.08]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <span className="text-xs font-semibold text-white/45">{card.num}</span>
                <div>
                  <h3 className="text-base font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/65">{card.description}</p>
                </div>
                <div className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full bg-[#C81E2E] transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
