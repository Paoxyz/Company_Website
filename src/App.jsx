import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import MetricsTable from './components/MetricsTable';
import LogoMarquee from './components/LogoMarquee';
import ScrollStatement from './components/ScrollStatement';
import ProcessSteps from './components/ProcessSteps';
import PrinciplesList from './components/PrinciplesList';
import TelemetrySection from './components/TelemetrySection';
import CityPortfolioCarousel from './components/CityPortfolioCarousel';
import SplitCards from './components/SplitCards';
import FeatureCarousel from './components/FeatureCarousel';
import FaqAccordion from './components/FaqAccordion';
import PortalContact from './components/PortalContact';
import FoundersSection from './components/FoundersSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeCity, setActiveCity] = useState('all');
  const [toast, setToast] = useState('');

  // Lenis Smooth Scroll synced with GSAP ScrollTrigger + smooth anchor links
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -64,
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const notify = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="min-h-screen bg-[#0B0D0E] text-white">
      <Navbar onSelectCity={(city) => setActiveCity(city)} />

      <main>
        <HeroCanvas />
        <MetricsTable activeCity={activeCity} onSelectCity={setActiveCity} />
        <LogoMarquee />
        <ScrollStatement />
        <ProcessSteps />
        <PrinciplesList />
        <TelemetrySection />
        <CityPortfolioCarousel />
        <SplitCards />
        <FeatureCarousel />
        <FaqAccordion />
        <PortalContact onNotify={notify} />
        <FoundersSection />
      </main>

      <Footer onNotify={notify} />

      {/* Toast Notification */}
      <div
        className={`fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0D0E] shadow-2xl transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
