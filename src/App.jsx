import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Trash2, Copy } from 'lucide-react';

import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import MetricsTable from './components/MetricsTable';
import ScrollStatement from './components/ScrollStatement';
import ProcessSteps from './components/ProcessSteps';
import TelemetrySection from './components/TelemetrySection';
import SplitCards from './components/SplitCards';
import FeatureCarousel from './components/FeatureCarousel';
import FaqAccordion from './components/FaqAccordion';
import PortalContact from './components/PortalContact';
import FoundersSection from './components/FoundersSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeCity, setActiveCity] = useState('all');
  const [itinerary, setItinerary] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const handleToggleSave = (vendor) => {
    setItinerary((prev) => {
      const exists = prev.some((v) => v.id === vendor.id);
      if (exists) {
        notify(`Removed ${vendor.name} from itinerary`);
        return prev.filter((v) => v.id !== vendor.id);
      }
      notify(`Saved ${vendor.name} to itinerary`);
      return [...prev, vendor];
    });
  };

  const handleCopyItinerary = () => {
    if (!itinerary.length) {
      notify('Save at least one local spot first.');
      return;
    }
    const text =
      'My LokalLedger Trip Plan:\n' +
      itinerary.map((v, i) => `${i + 1}. ${v.name} (${v.category} — ${v.city})`).join('\n');
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    notify('Trip itinerary copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-[#0B0D0E] text-white">
      <Navbar
        onSelectCity={(city) => setActiveCity(city)}
        itineraryCount={itinerary.length}
        onOpenItinerary={() => setDrawerOpen(true)}
      />

      <main>
        <HeroCanvas />
        <MetricsTable
          activeCity={activeCity}
          onSelectCity={setActiveCity}
          savedIds={itinerary.map((v) => v.id)}
          onToggleSave={handleToggleSave}
        />
        <ScrollStatement />
        <ProcessSteps />
        <TelemetrySection />
        <SplitCards />
        <FeatureCarousel />
        <FaqAccordion />
        <PortalContact onNotify={notify} />
        <FoundersSection onNotify={notify} />
      </main>

      <Footer onNotify={notify} />

      {/* Itinerary Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white text-[#0B0D0E] shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <h3 className="text-base font-semibold">Saved Trip Itinerary</h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-1 text-black/50 hover:bg-black/5 hover:text-black"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-6">
              {itinerary.length === 0 ? (
                <p className="mt-10 text-center text-sm text-black/50">
                  No local spots saved yet. Click any vendor row in Local Discovery Infrastructure
                  to build your trip.
                </p>
              ) : (
                itinerary.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-2xl border border-black/10 p-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-black/55">
                        {item.category} &bull; {item.city}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleSave(item)}
                      className="rounded-lg p-1.5 text-black/45 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-black/10 px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  setItinerary([]);
                  notify('Itinerary cleared');
                }}
                className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-black/70 hover:border-black"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={handleCopyItinerary}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A30B1A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C81E2E]"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Plan
              </button>
            </div>
          </aside>
        </div>
      )}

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
