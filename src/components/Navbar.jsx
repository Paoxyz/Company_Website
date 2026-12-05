import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, Compass, Store, Users, ClipboardList } from 'lucide-react';
import { DESTINATION_LINKS } from '../data/lokalData';

export default function Navbar({ onSelectCity, itineraryCount, onOpenItinerary }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0D0E]/80 backdrop-blur-xl border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2.5 text-white group">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/5 transition-colors group-hover:border-[#C81E2E]">
              <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none">
                <path
                  d="M6 21L12 16L16 18L22 12"
                  stroke="#3B82B6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="6" cy="18" r="2.6" fill="#B81D24" stroke="#FFFFFF" strokeWidth="0.9" />
                <circle cx="14" cy="13" r="2.6" fill="#B81D24" stroke="#FFFFFF" strokeWidth="0.9" />
                <circle cx="22" cy="9" r="2.6" fill="#B81D24" stroke="#FFFFFF" strokeWidth="0.9" />
              </svg>
            </span>
            <div className="leading-none">
              <span className="text-base font-semibold tracking-tight">
                Lokal<span className="text-[#C81E2E]">Ledger</span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.14em] text-white/50">
                WonderFilled
              </span>
            </div>
          </a>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75">
            <a href="#directory" className="hover:text-white transition-colors">
              Discovery
            </a>
            <a href="#statement" className="hover:text-white transition-colors">
              Platform
            </a>
            <a href="#telemetry" className="hover:text-white transition-colors">
              Impact
            </a>

            {/* Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-1 hover:text-white transition-colors py-1"
              >
                Destinations
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#C81E2E]' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute left-1/2 top-full pt-3 -translate-x-1/2 transition-all duration-200 ${
                  dropdownOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                <div className="w-56 rounded-2xl bg-white p-2 text-[#0B0D0E] shadow-2xl border border-black/5">
                  {DESTINATION_LINKS.map((item) => (
                    <a
                      key={item.city}
                      href="#directory"
                      onClick={() => {
                        onSelectCity(item.city);
                        setDropdownOpen(false);
                      }}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#17191A] hover:bg-[#FDF2F3] hover:text-[#A30B1A] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a href="#founders" className="hover:text-white transition-colors">
              Founders
            </a>
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenItinerary}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/85 hover:border-[#C81E2E]/60 hover:text-white transition-colors"
            >
              Itinerary
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A30B1A] px-1.5 text-[11px] font-bold text-white">
                {itineraryCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0B0D0E] shadow-lg transition-all hover:bg-[#C81E2E] hover:text-white"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden rounded-lg border border-white/15 p-2 text-white"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-3 border-t border-white/10 bg-[#0B0D0E]/95 backdrop-blur-xl px-6 py-5 space-y-4">
            <a href="#directory" onClick={() => setMobileOpen(false)} className="block text-sm text-white/80 hover:text-white">
              Discovery
            </a>
            <a href="#statement" onClick={() => setMobileOpen(false)} className="block text-sm text-white/80 hover:text-white">
              Platform
            </a>
            <a href="#telemetry" onClick={() => setMobileOpen(false)} className="block text-sm text-white/80 hover:text-white">
              Impact
            </a>
            <a href="#founders" onClick={() => setMobileOpen(false)} className="block text-sm text-white/80 hover:text-white">
              Founders
            </a>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="block text-sm text-[#C81E2E] font-medium">
              Partner With Us
            </a>
          </div>
        )}
      </header>

      {/* Glassmorphic Access Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#121517]/90 p-6 text-white shadow-2xl backdrop-blur-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C81E2E] shadow-[0_0_12px_#C81E2E]" />
                <h3 className="text-lg font-medium tracking-tight">Connect to LokalLedger</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <a
                href="#directory"
                onClick={() => setModalOpen(false)}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 hover:border-[#C81E2E]/60 hover:bg-[#C81E2E]/10 transition-all"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C81E2E]">
                  <Compass className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Explore Verified Destinations</p>
                  <p className="text-xs text-white/55">Zamboanga, Dipolog, Dapitan &amp; Pagadian</p>
                </div>
              </a>

              <a
                href="#contact"
                onClick={() => setModalOpen(false)}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 hover:border-[#C81E2E]/60 hover:bg-[#C81E2E]/10 transition-all"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C81E2E]">
                  <Store className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Onboard as a Local Vendor</p>
                  <p className="text-xs text-white/55">Join our Accessible Vendor Portal</p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onOpenItinerary();
                }}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-left hover:border-[#C81E2E]/60 hover:bg-[#C81E2E]/10 transition-all"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C81E2E]">
                  <ClipboardList className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">View Saved Trip Itinerary ({itineraryCount})</p>
                  <p className="text-xs text-white/55">Review or copy your selected spots</p>
                </div>
              </button>

              <a
                href="#founders"
                onClick={() => setModalOpen(false)}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 hover:border-[#C81E2E]/60 hover:bg-[#C81E2E]/10 transition-all"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C81E2E]">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Meet the WonderFilled Founders</p>
                  <p className="text-xs text-white/55">Western Mindanao State University CSE Team</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
