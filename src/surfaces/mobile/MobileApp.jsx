import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon, TealButton, Swap, LiveDot, EASE } from '../../components/ui.jsx';
import { vehicles, recent, statusSteps, bottomNav } from '../../data/mock.js';

// ---------------------------------------------------------------------------
// Phone chrome
// ---------------------------------------------------------------------------

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1.5 text-[12px] font-semibold shrink-0">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="#fff">
          <rect x="0" y="7" width="3" height="5" rx="1" />
          <rect x="4.5" y="4" width="3" height="8" rx="1" />
          <rect x="9" y="2" width="3" height="10" rx="1" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="22" height="12" viewBox="0 0 24 13">
          <rect x="1" y="1" width="20" height="11" rx="3" fill="none" stroke="#fff" strokeWidth="1.5" />
          <rect x="3" y="3" width="14" height="7" rx="1.5" fill="#fff" />
        </svg>
      </span>
    </div>
  );
}

function BottomNav({ screen, go }) {
  return (
    <div className="flex border-t border-line bg-ink shrink-0">
      {bottomNav.map((n) => {
        const on = screen === n.key;
        return (
          <button
            key={n.key}
            onClick={() => go(n.key)}
            className="flex-1 flex flex-col items-center gap-1 py-2.5 transition-colors"
            style={{ color: on ? '#14B8A6' : '#666' }}
          >
            <Icon d={n.path} size={21} sw={1.9} />
            <span className="text-[10px] font-semibold">{n.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Screens
// ---------------------------------------------------------------------------

function Home({ go }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="text-[12px] text-dim">Good morning</div>
          <div className="font-medium text-[24px]" style={{ letterSpacing: '-.5px' }}>
            Ananya
          </div>
        </div>
        <button className="relative w-9 h-9 border border-line grid place-items-center" aria-label="Notifications">
          <Icon d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" size={20} sw={1.6} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-teal" />
        </button>
      </div>

      <button
        onClick={() => go('book')}
        className="relative w-full overflow-hidden border border-line p-5 text-left mb-4"
        style={{ background: 'radial-gradient(120% 110% at 15% 0%, #234a5c, #101d24 72%)' }}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="relative font-medium text-[22px] leading-[1.2] mb-4" style={{ letterSpacing: '-.4px' }}>
          Need parking
          <br />
          right now?
        </div>
        <span className="relative inline-flex items-center h-10 px-4 bg-teal text-deep font-bold text-[12px] uppercase tracking-cta">
          Request →
        </span>
      </button>

      <button
        onClick={() => go('tracking')}
        className="w-full panel p-4 text-left mb-6 hover:bg-raised transition-colors"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="flex items-center gap-2 eyebrow">
            <LiveDot /> Active booking
          </span>
          <span className="text-[11px] text-dim font-semibold">PS-7741</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0f2b22] grid place-items-center text-teal shrink-0">
            <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z" size={22} sw={1.6} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[14px]">Valet on the way</div>
            <div className="text-[12px] text-muted">Forum Mall · ETA 4 min</div>
          </div>
          <span className="text-dim text-[20px]">›</span>
        </div>
      </button>

      <div className="flex items-center justify-between mb-3">
        <span className="eyebrow-dim">Recent</span>
        <button className="text-[12px] text-teal font-semibold" onClick={() => go('history')}>
          See all
        </button>
      </div>
      {recent.map((r, i) => (
        <motion.div
          key={r.place}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: EASE }}
          className="flex items-center gap-3 py-3 border-b border-linesoft last:border-b-0"
        >
          <div className="w-9 h-9 border border-line grid place-items-center text-muted shrink-0">
            <Icon d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" size={17} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[13.5px] truncate">{r.place}</div>
            <div className="text-[11.5px] text-dim">{r.date}</div>
          </div>
          <div className="font-bold text-[13.5px]">{r.amount}</div>
        </motion.div>
      ))}
    </div>
  );
}

function Book({ go, sel, setSel, dur, setDur }) {
  return (
    <div className="flex flex-col h-full">
      {/* Map-first: the pin is what you're actually setting */}
      <div
        className="relative h-[190px] shrink-0"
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
        <button
          onClick={() => go('home')}
          aria-label="Back"
          className="absolute left-4 top-4 w-9 h-9 bg-ink/80 backdrop-blur grid place-items-center border border-line"
        >
          <Icon d="M15 6l-6 6 6 6" size={19} sw={2.2} />
        </button>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-bob">
          <span className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-teal animate-pulsering" />
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" className="relative">
            <path d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" fill="#14B8A6" stroke="#fff" strokeWidth="1.4" />
            <circle cx="12" cy="10" r="2.6" fill="#04201C" />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div className="eyebrow-dim mb-2.5">Where to park?</div>
        <div className="flex items-center gap-2.5 border border-line bg-ink px-3.5 h-12 mb-6">
          <Icon d="M21 21l-4-4M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" size={18} sw={2} className="text-dim" />
          <span className="text-[14px] font-medium">Forum Mall, Koramangala</span>
        </div>

        <div className="eyebrow-dim mb-2.5">Your vehicle</div>
        <div className="flex flex-col gap-2 mb-6">
          {vehicles.map((v) => {
            const on = v.id === sel;
            return (
              <button
                key={v.id}
                onClick={() => setSel(v.id)}
                className="flex items-center gap-3 p-3 border text-left transition-colors"
                style={{ borderColor: on ? '#14B8A6' : '#303030' }}
              >
                <div className="w-10 h-10 bg-[#0f2b22] grid place-items-center text-teal shrink-0">
                  <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5ZM7.5 14h.01M16.5 14h.01" size={24} sw={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-[14px]">{v.name}</div>
                  <div className="text-[11.5px] text-dim">{v.plate} · {v.type}</div>
                </div>
                {on && (
                  <span className="w-5 h-5 bg-teal grid place-items-center shrink-0">
                    <Icon d="M5 13l4 4L19 7" size={13} sw={3} className="text-deep" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="eyebrow-dim mb-2.5">How long?</div>
        <div className="flex items-center justify-between border border-line px-4 h-16">
          <button
            onClick={() => setDur(Math.max(1, dur - 1))}
            aria-label="Fewer hours"
            className="w-10 h-10 border border-line text-[22px] leading-none grid place-items-center hover:border-teal transition-colors"
          >
            −
          </button>
          <div>
            <span className="font-bold text-[30px]" style={{ letterSpacing: '-1px' }}>{dur}</span>
            <span className="text-[14px] text-dim"> hrs</span>
          </div>
          <button
            onClick={() => setDur(Math.min(24, dur + 1))}
            aria-label="More hours"
            className="w-10 h-10 border border-line text-[22px] leading-none grid place-items-center hover:border-teal transition-colors"
          >
            +
          </button>
        </div>
      </div>

      <div className="p-4 border-t border-line shrink-0">
        <TealButton onClick={() => go('estimate')} className="w-full py-4 text-[13px]">
          Get estimate
        </TealButton>
      </div>
    </div>
  );
}

function Estimate({ go, fare, vehicle, dur }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => go('book')} aria-label="Back" className="w-9 h-9 border border-line grid place-items-center">
          <Icon d="M15 6l-6 6 6 6" size={19} sw={2.2} />
        </button>
        <div className="font-medium text-[20px]" style={{ letterSpacing: '-.4px' }}>Your estimate</div>
      </div>

      <div className="border border-line mb-4">
        <div className="flex items-center gap-3 p-4 border-b border-line">
          <Icon d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" size={19} sw={1.8} className="text-teal shrink-0" />
          <div>
            <div className="font-semibold text-[13.5px]">Forum Mall, Koramangala</div>
            <div className="text-[11.5px] text-dim">Pickup point</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4">
          <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z" size={19} sw={1.6} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[13.5px]">{vehicle.name}</div>
            <div className="text-[11.5px] text-dim">{vehicle.plate}</div>
          </div>
          <div className="font-semibold text-[13.5px]">{dur} hrs</div>
        </div>
      </div>

      <div className="panel p-4 mb-4">
        <div className="eyebrow-dim mb-3.5">Fare breakdown</div>
        {[
          ['Base fee', `₹${fare.base}`],
          [`Parking (₹${fare.perHour} × ${dur}h)`, `₹${fare.parking}`],
          ['Peak surge · 1.2×', `₹${fare.surge}`],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-2 text-[13.5px] text-muted">
            <span>{k}</span>
            <span className="text-white font-semibold">{v}</span>
          </div>
        ))}
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-linesoft">
          <span className="font-semibold text-[14px]">Total</span>
          <span className="font-bold text-[22px] text-teal">₹{fare.total}</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-[12.5px] text-teal4 mb-5">
        <Icon d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" size={17} sw={1.7} className="shrink-0" />
        Fully insured. No charge until pickup.
      </div>

      <TealButton onClick={() => go('confirm')} className="w-full py-4 text-[13px]">
        Continue
      </TealButton>
    </div>
  );
}

function Confirm({ go, fare, vehicle, dur }) {
  const pay = fare.total - 50;
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => go('estimate')} aria-label="Back" className="w-9 h-9 border border-line grid place-items-center">
          <Icon d="M15 6l-6 6 6 6" size={19} sw={2.2} />
        </button>
        <div className="font-medium text-[20px]" style={{ letterSpacing: '-.4px' }}>Confirm &amp; pay</div>
      </div>

      <div className="eyebrow-dim mb-2.5">Payment method</div>
      <div className="flex items-center gap-3 border border-line p-3.5 mb-3">
        <div className="w-12 h-8 border border-line grid place-items-center text-[10px] font-bold text-teal shrink-0">
          UPI
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-[13.5px] truncate">ananya@okhdfcbank</div>
          <div className="text-[11.5px] text-dim">Default · via Razorpay</div>
        </div>
        <button className="text-[12px] text-teal font-semibold shrink-0">Change</button>
      </div>

      <div className="flex items-center justify-between border border-teal bg-[#0f2b22] px-3.5 h-11 mb-5">
        <span className="text-[12.5px] font-semibold text-teal4">FIRST50 applied</span>
        <span className="text-[13px] font-bold text-teal">−₹50</span>
      </div>

      <div className="panel p-4 mb-5">
        <div className="flex items-center justify-between py-1.5 text-[13.5px] text-muted">
          <span>{vehicle.name} · {dur} hrs</span>
          <span className="text-white font-semibold">₹{fare.total}</span>
        </div>
        <div className="flex items-center justify-between py-1.5 text-[13.5px] text-muted">
          <span>Promo</span>
          <span className="text-teal font-semibold">−₹50</span>
        </div>
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-linesoft">
          <span className="font-semibold text-[14px]">Amount to pay</span>
          <span className="font-bold text-[22px] text-teal">₹{pay}</span>
        </div>
      </div>

      <TealButton onClick={() => go('tracking')} className="w-full py-4 text-[13px]">
        Request a valet
      </TealButton>
    </div>
  );
}

function Tracking({ go, step, setStep }) {
  const current = statusSteps[Math.min(step, statusSteps.length - 1)];
  const p = Math.min(1, step / 5);

  return (
    <div>
      {/* Live map */}
      <div
        className="relative h-[270px]"
        style={{ background: 'linear-gradient(160deg,#20333c,#101922)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <svg className="absolute inset-0" width="100%" height="270">
          <path
            d="M48 210 C 130 165, 180 125, 250 62"
            stroke="#14B8A6"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="2 11"
            className="animate-dash"
          />
        </svg>

        {/* Destination */}
        <div className="absolute right-[52px] top-[42px]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" fill="#fff" />
          </svg>
        </div>

        {/* Valet marker slides along the route as status advances */}
        <motion.div
          className="absolute"
          animate={{ left: `${14 + p * 62}%`, top: `${72 - p * 52}%` }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="absolute inset-0 -m-2 rounded-full bg-teal/40 animate-pulsering" />
          <div className="relative w-8 h-8 bg-teal grid place-items-center">
            <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z" size={19} sw={1.7} className="text-deep" />
          </div>
        </motion.div>

        <button
          onClick={() => go('home')}
          aria-label="Back"
          className="absolute left-4 top-4 w-9 h-9 bg-ink/80 backdrop-blur border border-line grid place-items-center"
        >
          <Icon d="M15 6l-6 6 6 6" size={19} sw={2.2} />
        </button>
      </div>

      {/* Sheet */}
      <div className="px-5 py-5 -mt-4 relative bg-ink border-t border-line">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="font-medium text-[20px]" style={{ letterSpacing: '-.4px' }}>
              {current.label}
            </div>
            <div className="text-[12.5px] text-teal4">ETA 4 min</div>
          </div>
          <span className="text-[11px] text-dim font-semibold">PS-7741</span>
        </div>

        <div className="flex items-center gap-3 panel p-3 mb-4">
          <div className="w-10 h-10 bg-teal grid place-items-center text-deep font-bold text-[13px] shrink-0">
            RK
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[13.5px]">Rahul K.</div>
            <div className="text-[11.5px] text-dim">★ 4.9 · Your valet</div>
          </div>
          <button aria-label="Call valet" className="w-9 h-9 border border-line grid place-items-center text-teal">
            <Icon d="M4 5l5-1 2 5-3 2a13 13 0 0 0 6 6l2-3 5 2-1 5A17 17 0 0 1 2 7Z" size={18} sw={1.6} />
          </button>
          <button aria-label="Message valet" className="w-9 h-9 bg-teal grid place-items-center text-deep">
            <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" size={18} sw={1.8} />
          </button>
        </div>

        {/* Handover coupon */}
        <div className="flex items-center gap-4 border border-teal bg-[#0f2b22] p-4 mb-5">
          <div className="w-14 h-14 bg-white grid place-items-center shrink-0">
            <svg width="40" height="40" viewBox="0 0 100 100">
              {[
                [12, 12, 16], [42, 12, 14], [72, 12, 16],
                [12, 42, 14], [60, 42, 14],
                [12, 72, 16], [42, 72, 14], [72, 72, 16],
              ].map(([x, y, s], i) => (
                <rect key={i} x={x} y={y} width={s} height={s} fill="#0d0d0d" />
              ))}
            </svg>
          </div>
          <div>
            <div className="text-[9.5px] font-bold uppercase tracking-[1.2px] text-teal4 mb-1">
              Pickup OTP
            </div>
            <div className="font-bold text-[28px] tracking-[6px] leading-none">4827</div>
            <div className="text-[11px] text-muted mt-1.5">Show or read to your valet</div>
          </div>
        </div>

        <div className="eyebrow-dim mb-3">Live status</div>
        <div className="flex flex-col">
          {statusSteps.map((st, i) => {
            const done = i < step;
            const cur = i === step;
            return (
              <div key={st.k} className="flex gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className="w-5 h-5 grid place-items-center"
                    style={{
                      background: done ? '#14B8A6' : cur ? '#fff' : '#242424',
                      border: done || cur ? 'none' : '1px solid #303030',
                    }}
                  >
                    {done && <Icon d="M5 13l4 4L19 7" size={12} sw={3.2} className="text-deep" />}
                  </div>
                  {i < statusSteps.length - 1 && (
                    <div
                      className="w-0.5 flex-1 min-h-[26px]"
                      style={{ background: done ? '#14B8A6' : '#303030' }}
                    />
                  )}
                </div>
                <div className="pb-4">
                  <div
                    className="font-semibold text-[13.5px]"
                    style={{ color: i <= step ? '#fff' : '#666' }}
                  >
                    {st.label}
                  </div>
                  <div className="text-[11.5px] text-dim">{st.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => setStep(Math.min(8, step + 1))}
          className="w-full h-11 border border-line text-[12px] font-semibold text-muted hover:border-teal hover:text-teal transition-colors"
        >
          ▶ Advance status (demo)
        </button>
      </div>
    </div>
  );
}

function History() {
  return (
    <div className="px-5 py-4">
      <div className="font-medium text-[24px] mb-1" style={{ letterSpacing: '-.5px' }}>
        History
      </div>
      <div className="text-[12.5px] text-dim mb-5">Receipts &amp; past trips</div>
      {recent.map((r, i) => (
        <motion.div
          key={r.place}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08, ease: EASE }}
          className="panel p-4 mb-3"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <span className="font-semibold text-[14px]">{r.place}</span>
            <span className="text-[10px] font-bold uppercase tracking-[.5px] text-teal4 shrink-0">
              Completed
            </span>
          </div>
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[12px] text-dim">{r.date} · {r.car}</span>
            <span className="font-bold text-[15px]">{r.amount}</span>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 h-9 border border-line text-[12px] font-semibold hover:border-dim transition-colors">
              Receipt
            </button>
            <button className="flex-1 h-9 bg-teal text-deep text-[12px] font-bold uppercase tracking-[.8px]">
              Rebook
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------

export default function MobileApp() {
  const [screen, setScreen] = useState('home');
  const [sel, setSel] = useState('v1');
  const [dur, setDur] = useState(4);
  const [step, setStep] = useState(2);

  const vehicle = vehicles.find((v) => v.id === sel) || vehicles[0];
  const perHour = vehicle.rate;
  const parking = perHour * dur;
  const surge = Math.round(parking * 0.2);
  const fare = { base: 99, perHour, parking, surge, total: 99 + parking + surge };

  const go = (s) => {
    if (s === 'tracking') setStep(2);
    setScreen(s);
  };

  return (
    <div className="flex justify-center py-2">
      <div className="w-[390px] max-w-full h-[800px] border border-line bg-ink flex flex-col overflow-hidden relative">
        <StatusBar />
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <Swap key={screen} k={screen}>
              {screen === 'home' && <Home go={go} />}
              {screen === 'book' && (
                <Book go={go} sel={sel} setSel={setSel} dur={dur} setDur={setDur} />
              )}
              {screen === 'estimate' && <Estimate go={go} fare={fare} vehicle={vehicle} dur={dur} />}
              {screen === 'confirm' && <Confirm go={go} fare={fare} vehicle={vehicle} dur={dur} />}
              {screen === 'tracking' && <Tracking go={go} step={step} setStep={setStep} />}
              {screen === 'history' && <History />}
            </Swap>
          </AnimatePresence>
        </div>
        <BottomNav screen={screen} go={go} />
      </div>
    </div>
  );
}
