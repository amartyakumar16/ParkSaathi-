import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Icon, Logo, TealButton, GhostButton, SectionHead, Reveal,
  FloorGrid, Streak, EASE,
} from '../../components/ui.jsx';
import {
  navLinks, specs, steps, marquee, pricing, testimonials, faqs, footerCols,
} from '../../data/mock.js';

/** Browser chrome so the desktop site reads as a site, not a page section. */
function Chrome({ children }) {
  return (
    <div className="w-full max-w-site border border-line bg-surface overflow-hidden">
      <div className="flex items-center gap-[9px] px-4 py-[11px] bg-ink border-b border-line">
        <span className="w-[11px] h-[11px] rounded-full bg-[#404040]" />
        <span className="w-[11px] h-[11px] rounded-full bg-[#404040]" />
        <span className="w-[11px] h-[11px] rounded-full bg-[#404040]" />
        <div className="flex-1 mx-2 text-center bg-surface text-dim text-[12px] px-3 py-1.5 border border-line font-medium tracking-[.3px]">
          parksaathi.in
        </div>
      </div>
      <div className="max-h-[80vh] overflow-y-auto">{children}</div>
    </div>
  );
}

function SiteNav({ go }) {
  return (
    <div className="sticky top-0 z-[5] flex items-center justify-between h-16 gap-10 px-6 lg:px-10 bg-surface/90 backdrop-blur-md border-b border-line">
      <div className="flex items-center gap-10">
        <Logo size={30} />
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="font-semibold text-[13px] uppercase tracking-[.65px] text-muted hover:text-white transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-5">
        <button
          onClick={() => go('login')}
          className="font-semibold text-[13px] uppercase tracking-[.65px] text-white"
        >
          Log in
        </button>
        <TealButton onClick={() => go('mobile')} className="h-[42px] px-6" sweep={false}>
          Open app
        </TealButton>
      </div>
    </div>
  );
}

function Hero({ go }) {
  return (
    <div
      className="relative h-[560px] overflow-hidden"
      style={{
        background:
          'radial-gradient(120% 90% at 70% 0%, #234a5c 0%, #16303b 30%, #101d24 55%, #0c1116 100%)',
      }}
    >
      <FloorGrid />
      <Streak top="52%" width="34%" h={3} />
      <Streak top="60%" width="44%" h={5} delay=".8s" dur="4.4s" />

      {/* The pin is the thesis: your car, held somewhere, findable. */}
      <div className="absolute right-[15%] top-[22%] hidden sm:block">
        <div className="relative animate-bob">
          <span className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-[40%] w-8 h-8 rounded-full bg-teal animate-pulsering" />
          <svg
            width="48" height="48" viewBox="0 0 24 24" fill="none"
            className="relative"
            style={{ filter: 'drop-shadow(0 10px 20px rgba(20,184,166,.5))' }}
          >
            <path d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" fill="#14B8A6" />
            <circle cx="12" cy="10" r="2.8" fill="#04201C" />
          </svg>
        </div>
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,transparent 40%,rgba(12,17,22,.55) 72%,#181818 100%)',
        }}
      />

      <div className="absolute left-6 right-6 lg:left-10 lg:right-10 bottom-14">
        <motion.div
          className="inline-flex items-center gap-[9px] mb-[22px] eyebrow text-teal5"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <span className="w-[26px] h-px bg-teal" /> On-demand valet · Bengaluru &amp; Hyderabad
        </motion.div>

        <motion.h1
          className="font-medium text-[40px] sm:text-[54px] lg:text-[66px] leading-[1.05] m-0 max-w-[820px]"
          style={{ letterSpacing: '-1.4px' }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
        >
          Hand over the keys.
          <br />
          <span className="sheen">Take back your time.</span>
        </motion.h1>

        <motion.div
          className="flex flex-wrap items-center gap-4 mt-[34px]"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        >
          <TealButton onClick={() => go('mobile')} className="h-12 px-8 text-[14px]">
            Request parking
          </TealButton>
          <GhostButton className="h-12 px-8 text-[14px]">How it works</GhostButton>
        </motion.div>
      </div>
    </div>
  );
}

function SpecStrip() {
  return (
    <div className="border-y border-line">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {specs.map((s, i) => (
          <Reveal
            key={s.label}
            i={i}
            className="relative px-6 lg:px-9 py-11 border-r border-b lg:border-b-0 border-line hover:bg-raised transition-colors"
          >
            <div
              className="font-bold text-[40px] lg:text-[52px] leading-none"
              style={{ letterSpacing: '-1.4px' }}
            >
              {s.value}
              <span className="text-teal">{s.unit}</span>
            </div>
            <div className="mt-3 eyebrow-dim">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <div className="px-6 lg:px-10 py-20">
      <SectionHead eyebrow="The experience" title="Parked in four moves." className="mb-11" />
      {/* Numbered because this genuinely is a sequence — the order is the product. */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
        {steps.map((s, i) => (
          <Reveal
            key={s.n}
            i={i}
            className="bg-surface hover:bg-raised2 transition-colors duration-300"
            whileHover={{ y: -6 }}
          >
            <div
              className="h-[150px] relative overflow-hidden"
              style={{ background: 'linear-gradient(160deg,#20333c,#101922)' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
                  backgroundSize: '30px 30px',
                }}
              />
              <div
                className="absolute left-[22px] top-4 font-bold text-[56px] leading-none text-[#2a3d47]"
                style={{ letterSpacing: '-1.4px' }}
              >
                {s.n}
              </div>
              <div className="absolute right-[18px] bottom-4 text-teal">
                <Icon d={s.icon} size={22} />
              </div>
            </div>
            <div className="p-6">
              <div className="font-bold text-[17px] mb-2">{s.title}</div>
              <div className="text-[14px] leading-[1.5] text-muted">{s.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Marquee() {
  const loop = [...marquee, ...marquee, ...marquee, ...marquee];
  return (
    <div className="overflow-hidden border-y border-line bg-ink py-5">
      <div className="flex w-max animate-marquee">
        {loop.map((w, i) => (
          <div key={i} className="flex items-center gap-7 px-7 shrink-0">
            <span className="font-bold text-[30px] tracking-[3px] text-[#2a2a2a]">{w}</span>
            <span className="w-[9px] h-[9px] rounded-full bg-teal shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SafetyBand() {
  return (
    <div
      className="px-6 lg:px-10 py-20"
      style={{ background: 'linear-gradient(180deg,#0f9d8f,#14B8A6 64%)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-9">
        <h2
          className="font-medium text-[26px] lg:text-[32px] leading-[1.25] m-0 text-deep max-w-[620px]"
          style={{ letterSpacing: '-.36px' }}
        >
          Every trip fully insured, every valet background-verified. Peace of mind, engineered in.
        </h2>
        <button className="h-12 px-8 bg-deep text-white font-bold text-[14px] uppercase tracking-cta shrink-0">
          Our safety promise
        </button>
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <div className="bg-white text-surface px-6 lg:px-10 py-20">
      <div className="text-center mb-12">
        <div className="eyebrow text-[#0a7a6c] mb-3.5">Pricing</div>
        <h2 className="h-section text-surface">Transparent, by the hour.</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-[22px] max-w-[1000px] mx-auto">
        {pricing.map((p, i) => (
          <Reveal
            key={p.type}
            i={i}
            whileHover={{ y: -6 }}
            className={`border p-[30px] lg:p-9 ${
              p.light ? 'bg-white border-[#d2d2d2]' : 'bg-surface border-surface'
            }`}
          >
            <div
              className={`eyebrow mb-[22px] ${p.light ? 'text-dim' : 'text-teal'}`}
            >
              {p.type}
            </div>
            <div className="flex items-end gap-1.5 mb-2">
              <span
                className={`font-bold text-[56px] leading-none ${p.light ? 'text-surface' : 'text-white'}`}
                style={{ letterSpacing: '-1.4px' }}
              >
                {p.price}
              </span>
              <span
                className={`font-medium text-[15px] pb-[9px] ${p.light ? 'text-dim' : 'text-muted'}`}
              >
                {p.unit}
              </span>
            </div>
            <div className={`text-[13.5px] mb-6 ${p.light ? 'text-dim' : 'text-muted'}`}>
              {p.note}
            </div>
            <div className={`h-px mb-5 ${p.light ? 'bg-[#ebebeb]' : 'bg-line'}`} />
            {p.features.map((f) => (
              <div
                key={f}
                className={`flex items-center gap-2.5 py-[7px] text-[13.5px] ${
                  p.light ? 'text-dim' : 'text-muted'
                }`}
              >
                <span className={p.light ? 'text-[#0a7a6c]' : 'text-teal'}>✓</span> {f}
              </div>
            ))}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <div className="px-6 lg:px-10 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-11">
        <SectionHead eyebrow="Social proof" title="Loved by busy people." />
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-[26px]" style={{ letterSpacing: '-.5px' }}>
            4.9<span className="text-amber">★</span>
          </span>
          <span className="text-[12.5px] text-dim">from 12,000+ trips</span>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-px bg-line border border-line">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} i={i} className="bg-surface p-7 hover:bg-raised transition-colors">
            <div className="font-serif text-[44px] leading-none text-[#2a3d47] mb-1">&ldquo;</div>
            <p className="text-[14.5px] leading-[1.65] text-soft m-0 mb-[22px]">{t.quote}</p>
            <div className="flex items-center gap-3 pt-[18px] border-t border-linesoft">
              <div className="w-[38px] h-[38px] bg-teal grid place-items-center text-deep font-bold text-[13px] shrink-0">
                {t.initials}
              </div>
              <div>
                <div className="font-semibold text-[13.5px]">{t.name}</div>
                <div className="text-[11.5px] text-dim">{t.role}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="bg-ink border-y border-line px-6 lg:px-10 py-20">
      <div className="max-w-[720px] mx-auto">
        <div className="text-center mb-10">
          <div className="eyebrow mb-3.5">FAQ</div>
          <h2 className="h-section">Questions, answered.</h2>
        </div>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border border-line bg-surface mb-px">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-[15px]">{f.q}</span>
                <span
                  className={`w-[22px] h-[22px] shrink-0 grid place-items-center font-bold text-base leading-none ${
                    isOpen ? 'bg-teal text-deep' : 'border border-line text-muted'
                  }`}
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-[22px] text-[14px] leading-[1.6] text-muted max-w-[600px]">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CtaBand({ go }) {
  return (
    <div
      className="border-t border-line px-6 lg:px-10 py-[100px] text-center"
      style={{ background: 'radial-gradient(90% 140% at 50% 0%, #1c3d4a, #181818 62%)' }}
    >
      <h2
        className="font-medium text-[34px] lg:text-[48px] leading-[1.1] m-0 mb-3.5"
        style={{ letterSpacing: '-1.12px' }}
      >
        Get the app.
        <br />
        <span className="sheen">Get your time back.</span>
      </h2>
      <p className="text-[15px] text-muted m-0 mb-[34px]">
        Live tracking, saved cars, one-tap booking — in your pocket.
      </p>
      <div className="flex items-center justify-center gap-3.5 flex-wrap">
        <TealButton onClick={() => go('mobile')} className="h-12 px-8 text-[14px]" sweep={false}>
          Download for iOS
        </TealButton>
        <GhostButton onClick={() => go('mobile')} className="h-12 px-8 text-[14px]">
          Download for Android
        </GhostButton>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="border-t border-line px-6 lg:px-10 pt-14 pb-11">
      <div className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-9">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-[26px] h-[26px] bg-teal" />
            <span className="font-semibold text-[15px]">PARKSAATHI</span>
          </div>
          <p className="text-[13px] leading-[1.5] text-dim m-0 max-w-[230px]">
            On-demand valet parking for Indian cities. Vetted valets, insured trips, live tracking.
          </p>
        </div>
        {footerCols.map((c) => (
          <div key={c.title}>
            <div className="eyebrow text-white mb-4">{c.title}</div>
            <div className="flex flex-col gap-[11px]">
              {c.links.map((lk) => (
                <a
                  key={lk}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-[13px] text-muted hover:text-white transition-colors"
                >
                  {lk}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-11 pt-6 border-t border-line flex items-center justify-between flex-wrap gap-3.5">
        <span className="text-[12.5px] text-dim">© 2026 ParkSaathi Mobility Pvt. Ltd.</span>
        <span className="text-[12.5px] text-dim">Bengaluru · Hyderabad · Chennai soon</span>
      </div>
    </div>
  );
}

export default function Website({ go }) {
  return (
    <Chrome>
      <SiteNav go={go} />
      <Hero go={go} />
      <SpecStrip />
      <HowItWorks />
      <Marquee />
      <SafetyBand />
      <Pricing />
      <Testimonials />
      <Faq />
      <CtaBand go={go} />
      <Footer />
    </Chrome>
  );
}
