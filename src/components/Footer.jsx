import React, { useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';

export default function Footer({ onNotify }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    if (onNotify) onNotify('Subscribed to LokalLedger updates!');
  };

  return (
    <footer className="border-t border-white/10 bg-[#070809] pt-20 pb-10 text-white">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-[1.2fr_1.5fr]">
          <div>
            <h3 className="text-2xl sm:text-3xl font-normal leading-tight tracking-tight">
              Discover Zamboanga with
              <br />
              <span className="text-white/45">LokalLedger</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Platform
              </h4>
              <ul className="space-y-2.5 text-sm text-white/55">
                <li>
                  <a href="#directory" className="hover:text-white transition-colors">
                    Discovery Map
                  </a>
                </li>
                <li>
                  <a href="#statement" className="hover:text-white transition-colors">
                    Core Features
                  </a>
                </li>
                <li>
                  <a href="#telemetry" className="hover:text-white transition-colors">
                    Market Impact
                  </a>
                </li>
                <li>
                  <a href="#founders" className="hover:text-white transition-colors">
                    Founders &amp; CSE
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Community
              </h4>
              <ul className="space-y-2.5 text-sm text-white/55">
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Become a Partner
                  </a>
                </li>
                <li>
                  <a href="#founders" className="hover:text-white transition-colors">
                    WMSU Team
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Venture
              </h4>
              <ul className="space-y-2.5 text-sm text-white/55">
                <li>WonderFilled</li>
                <li>Western Mindanao State University</li>
                <li>Zamboanga City, Philippines</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pill Wordmark & Newsletter Bar */}
        <div className="grid grid-cols-1 gap-4 pb-10 md:grid-cols-[1fr_1.3fr]">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C81E2E]" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              LokalLedger <span className="font-normal text-white/50">by WonderFilled</span>
            </span>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center"
          >
            <span className="text-sm text-white/70">Subscribe to our updates</span>
            {!subscribed ? (
              <div className="flex items-center gap-2 border-b border-white/20 pb-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-44 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-white/80 hover:text-[#C81E2E] transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C81E2E]">
                <Check className="h-4 w-4" /> Subscribed!
              </span>
            )}
          </form>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>
            &copy; 2026 WonderFilled &mdash; LokalLedger. Built at Western Mindanao State
            University, Zamboanga City.
          </span>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition-all hover:border-[#C81E2E] hover:bg-[#A30B1A] hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
