import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

function StarfieldScene({ pointerRef }) {
  const starsRef = useRef();

  const starPositions = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 480; i++) {
      pts.push(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 12,
        -2 - Math.random() * 6
      );
    }
    return new Float32Array(pts);
  }, []);

  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.012;
      starsRef.current.rotation.x = THREE.MathUtils.lerp(
        starsRef.current.rotation.x,
        -pointerRef.current.y * 0.08,
        0.04
      );
      starsRef.current.rotation.z = THREE.MathUtils.lerp(
        starsRef.current.rotation.z,
        pointerRef.current.x * 0.06,
        0.04
      );
    }
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={starPositions.length / 3}
          array={starPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.032} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function HeroCanvas() {
  const heroRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-logo-center', {
        scale: 0.88,
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.1,
      });
      gsap.from('.hero-word', {
        yPercent: 115,
        opacity: 0,
        duration: 0.95,
        stagger: 0.055,
        ease: 'power4.out',
        delay: 0.25,
      });
      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.6,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const line1 = ['Authentic', 'local', 'travel'];
  const line2 = ['for', 'the', 'next', 'generation', 'of'];

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-b from-[#07090A] via-[#0B0D0E] to-[#24070B] pt-24 pb-12"
    >
      {/* Interactive Three.js Starfield */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5.8], fov: 46 }} dpr={[1, 2]}>
          <StarfieldScene pointerRef={pointerRef} />
        </Canvas>
      </div>

      {/* Warm Terracotta Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 z-0 h-[420px] w-[min(1100px,130vw)] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(185,20,36,0.42) 0%, rgba(185,20,36,0.16) 42%, transparent 72%)',
        }}
      />

      {/* Desert Dunes Silhouette */}
      <div aria-hidden="true" className="desert-dunes pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44" />

      {/* Center Hero Brand Showcase + Typography */}
      <div className="relative z-10 mx-auto my-auto flex w-[90%] max-w-4xl flex-col items-center pt-10 pb-8 text-center">
        {/* WonderFilled & LokalLedger Official Centerpiece Logo */}
        <div
          className="hero-logo-center mb-8 flex flex-col items-center transition-transform duration-200 ease-out"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5B7BD] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
            WonderFilled
          </span>

          {/* Authentic LokalLedger 3-Pin Connected Route Logo (from venture-journey.pdf) */}
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(185,20,36,0.22) 0%, rgba(163,11,26,0.14) 50%, transparent 75%)',
              }}
            />
            <svg
              viewBox="0 0 220 155"
              className="h-32 w-48 sm:h-36 sm:w-56 drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="LokalLedger Logo"
            >
              {/* Subtle Isometric Grid Mesh */}
              <g stroke="rgba(255,255,255,0.14)" strokeWidth="1">
                <path d="M110 14L170 48L110 82L50 48Z" />
                <path d="M110 48L170 82L110 116L50 82Z" />
                <path d="M80 31L140 65" />
                <path d="M140 31L80 65" />
                <path d="M80 65L140 99" />
                <path d="M140 65L80 99" />
                <path d="M50 48V82M110 14V116M170 48V82" />
              </g>

              {/* Stepped Route Connecting the 3 Pins */}
              <path
                d="M62 118 L86 104 L86 92 L110 78 L134 92 L158 78 L158 66"
                stroke="#3B82B6"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Route Node Hex/Dots */}
              <circle cx="62" cy="118" r="5" fill="#0B0D0E" stroke="#3B82B6" strokeWidth="3" />
              <circle cx="110" cy="78" r="5" fill="#0B0D0E" stroke="#3B82B6" strokeWidth="3" />
              <circle cx="158" cy="66" r="5" fill="#0B0D0E" stroke="#3B82B6" strokeWidth="3" />

              {/* Pin 1 (Bottom-Left) */}
              <g transform="translate(62, 114)">
                <path
                  d="M0 0 C-10 -12 -15 -22 -15 -31 C-15 -39.5 -8.3 -46 0 -46 C8.3 -46 15 -39.5 15 -31 C15 -22 10 -12 0 0 Z"
                  fill="#B81D24"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-31" r="7.5" fill="#FFFFFF" />
                <circle cx="0" cy="-31" r="3.4" fill="#0F3A60" />
              </g>

              {/* Pin 2 (Middle) */}
              <g transform="translate(110, 74)">
                <path
                  d="M0 0 C-10 -12 -15 -22 -15 -31 C-15 -39.5 -8.3 -46 0 -46 C8.3 -46 15 -39.5 15 -31 C15 -22 10 -12 0 0 Z"
                  fill="#B81D24"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-31" r="7.5" fill="#FFFFFF" />
                <circle cx="0" cy="-31" r="3.4" fill="#0F3A60" />
              </g>

              {/* Pin 3 (Top-Right) */}
              <g transform="translate(158, 62)">
                <path
                  d="M0 0 C-10 -12 -15 -22 -15 -31 C-15 -39.5 -8.3 -46 0 -46 C8.3 -46 15 -39.5 15 -31 C15 -22 10 -12 0 0 Z"
                  fill="#B81D24"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-31" r="7.5" fill="#FFFFFF" />
                <circle cx="0" cy="-31" r="3.4" fill="#0F3A60" />
              </g>
            </svg>

            {/* Wordmark */}
            <div className="-mt-1 flex items-baseline gap-0.5 text-2xl sm:text-3xl font-bold tracking-tight">
              <span className="text-white">Lokal</span>
              <span className="text-[#C81E2E]">Ledger</span>
            </div>
          </div>
        </div>

        {/* Main Staggered Headline */}
        <h1 className="text-3xl font-normal leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem]">
          <span className="block">
            {line1.map((word, idx) => (
              <span key={idx} className="mr-3 inline-block overflow-hidden align-bottom last:mr-0">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </span>
          <span className="mt-1 block">
            {line2.map((word, idx) => (
              <span key={idx} className="mr-3 inline-block overflow-hidden align-bottom">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom">
              <span className="hero-word inline-block font-serif italic text-[#F5B7BD]">
                explorers
              </span>
            </span>
          </span>
        </h1>

        <p className="hero-fade mt-5 max-w-xl text-sm sm:text-base text-white/70">
          Our web platform links overwhelmed travelers to trusted, authentic local vendors—crafted
          by <strong className="font-medium text-white">WonderFilled</strong>.
        </p>

        <div className="hero-fade mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#directory"
            className="rounded-full bg-[#A30B1A] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(185,20,36,0.38)] transition-all hover:-translate-y-0.5 hover:bg-[#C81E2E]"
          >
            Explore Local Map
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
          >
            Become a Local Partner
          </a>
        </div>
      </div>

      {/* Bottom Editorial Intro Strip */}
      <div className="hero-fade relative z-10 mx-auto grid w-[90%] max-w-6xl grid-cols-1 items-end gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
        <div>
          <span className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2E]" />
            Western Mindanao State University &bull; Zamboanga City
          </span>
          <p className="text-xl sm:text-2xl font-medium tracking-tight text-white">
            Start exploring with <span className="text-white/45">LokalLedger</span>
          </p>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed text-white/65 md:ml-auto md:max-w-md">
          Discover authentic local experiences while supporting small tourism businesses across
          Zamboanga City, Dipolog, Dapitan, and Pagadian.
        </p>
      </div>
    </section>
  );
}
