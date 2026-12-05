import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PortalContact({ onNotify }) {
  const sectionRef = useRef(null);
  const archRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', agreed: false });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        archRef.current,
        { scale: 0.86, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center center',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onNotify) onNotify('Inquiry received by the WonderFilled team!');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#080A0B] via-[#0B0D0E] to-[#22070B] py-28 text-white"
    >
      {/* Starry Ambient Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), radial-gradient(rgba(185,20,36,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px, 96px 96px',
          backgroundPosition: '0 0, 32px 44px',
        }}
      />

      <div className="relative z-10 mx-auto grid w-[92%] max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_440px_1fr]">
        <div className="text-center lg:text-right">
          <p className="text-2xl sm:text-3xl font-normal tracking-tight text-white/85">
            Explore locally with
          </p>
        </div>

        {/* Expanding Glowing Architectural Arch Portal */}
        <div
          ref={archRef}
          className="arch-portal-frame mx-auto w-full max-w-[440px] border border-[#C81E2E]/35 bg-[#111416]/85 p-8 sm:p-10 backdrop-blur-2xl"
        >
          {!submitted ? (
            <>
              <div className="mb-6 text-center">
                <span className="inline-block h-2 w-2 rounded-full bg-[#C81E2E] mb-3" />
                <h3 className="text-2xl font-medium tracking-tight">Get in touch</h3>
                <p className="mt-1.5 text-xs text-white/60">
                  Partner with WonderFilled or request early access to LokalLedger.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="First Name"
                  className="w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C81E2E] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Email Address"
                  className="w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C81E2E] focus:outline-none"
                />
                <textarea
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your local business or travel question..."
                  className="w-full resize-none border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C81E2E] focus:outline-none"
                />
                <label className="flex items-start gap-2.5 pt-1 text-[11px] text-white/60">
                  <input
                    type="checkbox"
                    required
                    checked={formState.agreed}
                    onChange={(e) => setFormState({ ...formState, agreed: e.target.checked })}
                    className="mt-0.5 accent-[#C81E2E]"
                  />
                  <span>
                    By submitting this form, you agree to be contacted by the WonderFilled WMSU
                    team.
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-[#A30B1A] py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(185,20,36,0.35)] transition-all hover:bg-[#C81E2E]"
                >
                  Submit
                </button>
              </form>
            </>
          ) : (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#C81E2E]" />
              <h3 className="mt-4 text-2xl font-medium">Thank you!</h3>
              <p className="mt-2 text-sm text-white/65">
                You&apos;re in. Our Western Mindanao State University team is reviewing your inquiry
                and will follow up shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: '', email: '', message: '', agreed: false });
                }}
                className="mt-7 rounded-full bg-[#A30B1A] px-8 py-2.5 text-sm font-semibold text-white hover:bg-[#C81E2E]"
              >
                OK
              </button>
            </div>
          )}
        </div>

        <div className="text-center lg:text-left">
          <p className="text-2xl sm:text-3xl font-normal tracking-tight text-white/85">
            LokalLedger the <span className="font-serif italic text-[#F5B7BD]">authentic</span> way
          </p>
        </div>
      </div>
    </section>
  );
}
