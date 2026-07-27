import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon, Logo, TealButton, Ring, EASE } from '../../components/ui.jsx';
import { loginTrust, liveFeed } from '../../data/mock.js';

const PARTICLES = [
  { left: '14%', size: 5, color: '#2DD4BF', dur: '7s', delay: '0s' },
  { left: '34%', size: 4, color: '#14B8A6', dur: '8.5s', delay: '1.4s' },
  { left: '55%', size: 6, color: '#2DD4BF', dur: '6.4s', delay: '2.6s' },
  { left: '72%', size: 4, color: '#7fe9dd', dur: '9s', delay: '.7s' },
  { left: '88%', size: 5, color: '#14B8A6', dur: '7.6s', delay: '3.4s' },
];

/** Left panel: ambient "city at night" with a live ops feed underneath. */
function CinemaPanel({ mode }) {
  return (
    <div
      className="relative overflow-hidden px-8 lg:px-10 py-11 flex flex-col justify-between gap-10"
      style={{
        background: 'radial-gradient(120% 90% at 30% 10%, #234a5c 0%, #16303b 35%, #0c1116 100%)',
      }}
    >
      <div
        className="absolute left-1/2 bottom-0 w-[280%] h-[60%] animate-grid pointer-events-none"
        style={{
          transform: 'translateX(-50%) perspective(500px) rotateX(70deg)',
          transformOrigin: 'bottom',
          backgroundImage:
            'linear-gradient(#14b8a622 1px,transparent 1px),linear-gradient(90deg,#14b8a622 1px,transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'linear-gradient(0deg,#000,transparent 80%)',
          WebkitMaskImage: 'linear-gradient(0deg,#000,transparent 80%)',
        }}
      />
      <div className="absolute -right-[70px] -top-[70px] w-[230px] h-[230px] rounded-full border border-dashed border-[#14b8a655] animate-ring pointer-events-none" />
      <div className="absolute -right-10 -top-10 w-[170px] h-[170px] rounded-full border border-[#14b8a622] animate-ringslow pointer-events-none" />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full pointer-events-none"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animation: `particle ${p.dur} ${p.delay} linear infinite`,
          }}
        />
      ))}

      <div className="relative">
        <Logo glow />
      </div>

      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
      >
        {mode === 'login' ? (
          <>
            <h2
              className="font-medium text-[34px] leading-[1.1] m-0 mb-3.5"
              style={{ letterSpacing: '-.7px' }}
            >
              Welcome back.
              <br />
              Your valet is
              <br />
              <span className="sheen">one tap away.</span>
            </h2>
            <p className="text-[14px] leading-[1.6] text-muted m-0 max-w-[300px]">
              Log in to request parking, track your valet live, and manage your saved cars.
            </p>
          </>
        ) : (
          <>
            <h2
              className="font-medium text-[34px] leading-[1.1] m-0 mb-3.5"
              style={{ letterSpacing: '-.7px' }}
            >
              Join ParkSaathi.
              <br />
              Never circle for
              <br />
              <span className="sheen">parking again.</span>
            </h2>
            <p className="text-[14px] leading-[1.6] text-muted m-0 max-w-[300px]">
              Create your account in under a minute — your first trip has ₹50 off.
            </p>
          </>
        )}
      </motion.div>

      {/* Signature element: what members get back, with a live ops ticker. */}
      <motion.div
        className="relative border border-white/10 backdrop-blur-md"
        style={{ background: 'rgba(10,16,20,.5)' }}
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[.08]">
          <span className="font-bold text-[10px] uppercase tracking-[1.6px] text-teal5">
            What members get back
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1px] text-teal4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-blip" />
            Live
          </span>
        </div>

        <div className="grid grid-cols-3 gap-px bg-white/[.08]">
          <div className="bg-ink/[.55] px-3 py-3.5 flex flex-col items-center gap-2">
            <Ring pct={75} label="18h" stroke={3} />
            <span className="text-[9.5px] font-semibold uppercase tracking-[.8px] text-[#8fa8b8] text-center">
              Saved / month
            </span>
          </div>
          <div className="bg-ink/[.55] px-3 py-3.5 flex flex-col items-center justify-center gap-2">
            <div className="font-bold text-[22px]" style={{ letterSpacing: '-.5px' }}>
              90<span className="text-teal text-[14px]">s</span>
            </div>
            <div className="w-11 h-[3px] bg-white/10">
              <motion.div
                className="h-full bg-teal origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, delay: 1, ease: EASE }}
              />
            </div>
            <span className="text-[9.5px] font-semibold uppercase tracking-[.8px] text-[#8fa8b8] text-center">
              Avg valet match
            </span>
          </div>
          <div className="bg-ink/[.55] px-3 py-3.5 flex flex-col items-center justify-center gap-2">
            <div className="font-bold text-[22px]" style={{ letterSpacing: '-.5px' }}>
              4.9<span className="text-amber text-[15px]">★</span>
            </div>
            <div className="flex gap-[3px]">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className="w-[5px] h-[5px] rounded-full"
                  style={{ background: n <= 4 ? '#14B8A6' : '#14b8a655' }}
                />
              ))}
            </div>
            <span className="text-[9.5px] font-semibold uppercase tracking-[.8px] text-[#8fa8b8] text-center">
              12k+ ratings
            </span>
          </div>
        </div>

        <div className="h-[34px] overflow-hidden border-t border-white/[.08]">
          <div className="animate-feed">
            {[...liveFeed, liveFeed[0]].map((f, i) => (
              <div
                key={i}
                className="h-[34px] flex items-center gap-[9px] px-4 text-[11.5px] text-[#a9c4d6] font-medium"
              >
                <span className="w-[5px] h-[5px] rounded-full bg-teal2 shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold text-[11px] uppercase tracking-[1px] text-muted mb-2.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function InputShell({ children }) {
  return (
    <div className="flex items-center gap-3 border border-line bg-ink px-3.5 h-[50px] transition-colors hover:border-dim focus-within:border-teal">
      {children}
    </div>
  );
}

export default function Auth({ go }) {
  const [mode, setMode] = useState('login');   // login | signup
  const [step, setStep] = useState('phone');   // phone | otp
  const [method, setMethod] = useState('phone'); // phone | email
  const [phone, setPhone] = useState('98765 43210');
  const [otp, setOtp] = useState(['4', '8', '2', '']);

  const setDigit = (i, v) => {
    const next = [...otp];
    next[i] = v.replace(/\D/g, '').slice(-1);
    setOtp(next);
  };

  return (
    <div className="w-full max-w-[1040px] border border-line grid lg:grid-cols-2 min-h-[600px] bg-surface">
      <div className="hidden lg:block">
        <CinemaPanel mode={mode} />
      </div>

      <div className="px-7 sm:px-12 py-11 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 'phone' ? (
            <motion.div
              key="phone"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="max-w-[380px] w-full mx-auto"
            >
              <h1
                className="font-medium text-[30px] m-0 mb-2"
                style={{ letterSpacing: '-.5px' }}
              >
                {mode === 'login' ? 'Log in' : 'Create your account'}
              </h1>
              <p className="text-[14px] text-muted m-0 mb-7 leading-[1.5]">
                {mode === 'login'
                  ? 'We send a one-time code — no password to remember.'
                  : 'One minute, one code, and ₹50 off your first trip.'}
              </p>

              {/* Method switch */}
              <div className="flex gap-0 mb-6 border border-line">
                {['phone', 'email'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMethod(m)}
                    className={`flex-1 h-10 font-semibold text-[12px] uppercase tracking-[.8px] transition-colors ${
                      method === m ? 'bg-teal text-deep' : 'text-muted hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {method === 'phone' ? (
                <Field label="Mobile number">
                  <InputShell>
                    <span className="font-semibold text-[14px] pr-3 border-r border-line">
                      🇮🇳 +91
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      inputMode="tel"
                      className="flex-1 bg-transparent border-0 outline-none text-[15px] font-semibold tracking-[1px] text-white"
                      aria-label="Mobile number"
                    />
                  </InputShell>
                </Field>
              ) : (
                <Field label="Email address">
                  <InputShell>
                    <Icon d="M3 7h18v10H3zM3 7l9 6 9-6" size={18} className="text-dim" />
                    <input
                      type="email"
                      defaultValue="ananya@example.com"
                      className="flex-1 bg-transparent border-0 outline-none text-[15px] font-medium text-white"
                      aria-label="Email address"
                    />
                  </InputShell>
                </Field>
              )}

              {mode === 'signup' && (
                <Field label="Full name">
                  <InputShell>
                    <Icon
                      d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.6-7 8-7s8 3 8 7"
                      size={18}
                      className="text-dim"
                    />
                    <input
                      defaultValue="Ananya Sharma"
                      className="flex-1 bg-transparent border-0 outline-none text-[15px] font-medium text-white"
                      aria-label="Full name"
                    />
                  </InputShell>
                </Field>
              )}

              <TealButton onClick={() => setStep('otp')} className="w-full h-[52px] text-[14px] mt-2">
                Send code
              </TealButton>

              <div className="flex items-center gap-3.5 my-5">
                <div className="flex-1 h-px bg-line" />
                <span className="text-[11px] text-dim font-semibold uppercase tracking-[1px]">
                  or continue with
                </span>
                <div className="flex-1 h-px bg-line" />
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 h-[46px] bg-white text-surface font-semibold text-[13px] transition-transform hover:-translate-y-0.5">
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" fill="#34A853" />
                    <path d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52Z" fill="#EA4335" />
                  </svg>
                  Google
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 h-[46px] bg-ink border border-line text-white font-semibold text-[13px] transition-colors hover:border-dim">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                    <path d="M17.05 12.5c0-2 1.6-3 1.7-3.05a3.6 3.6 0 0 0-2.85-1.55c-1.2-.12-2.35.7-2.96.7-.6 0-1.55-.68-2.55-.66a3.78 3.78 0 0 0-3.2 1.95c-1.36 2.37-.35 5.87 1 7.8.65.94 1.42 2 2.43 1.96.97-.04 1.34-.63 2.52-.63 1.17 0 1.5.63 2.53.61 1.05-.02 1.71-.95 2.35-1.9a8.3 8.3 0 0 0 1.06-2.18c-.02-.01-2.03-.78-2.06-3.1ZM15.1 6.1a3.5 3.5 0 0 0 .82-2.6 3.56 3.56 0 0 0-2.3 1.2 3.33 3.33 0 0 0-.84 2.5 2.94 2.94 0 0 0 2.32-1.1Z" />
                  </svg>
                  Apple
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-linesoft text-[13.5px] text-muted">
                {mode === 'login' ? 'New to ParkSaathi?' : 'Already have an account?'}
                <button
                  onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                  className="text-teal font-bold"
                >
                  {mode === 'login' ? 'Create account →' : 'Log in →'}
                </button>
              </div>

              <div className="mt-7 pt-5 border-t border-linesoft flex flex-col gap-2.5">
                {loginTrust.map((t) => (
                  <div key={t} className="flex items-center gap-2.5 text-[12.5px] text-dim">
                    <Icon d="M5 13l4 4L19 7" size={14} sw={2.4} className="text-teal shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="otp"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="max-w-[380px] w-full mx-auto"
            >
              <button
                onClick={() => setStep('phone')}
                className="inline-flex items-center gap-2 text-muted font-semibold text-[11px] uppercase tracking-[1px] mb-5"
              >
                ← Change number
              </button>
              <h1 className="font-medium text-[30px] m-0 mb-2.5" style={{ letterSpacing: '-.5px' }}>
                Enter the code
              </h1>
              <p className="text-[14px] text-muted m-0 mb-7 leading-[1.5]">
                Sent to <span className="text-white font-semibold">+91 {phone}</span>
              </p>

              <div className="flex gap-3 mb-6">
                {otp.map((d, i) => (
                  <input
                    key={i}
                    value={d}
                    onChange={(e) => setDigit(i, e.target.value)}
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit ${i + 1}`}
                    className={`flex-1 h-16 bg-ink border text-center font-bold text-[28px] outline-none transition-colors ${
                      d ? 'border-teal text-white' : 'border-dim text-dim'
                    } focus:border-teal`}
                  />
                ))}
              </div>

              <TealButton
                onClick={() => go('dashboard')}
                className="w-full h-[52px] text-[14px]"
                sweep={false}
              >
                Verify &amp; continue
              </TealButton>

              <div className="text-center mt-5 pt-4 text-[13px] text-muted">
                Didn&apos;t get it? <span className="text-dim font-semibold">Resend in 0:24</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
