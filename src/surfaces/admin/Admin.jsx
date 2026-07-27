import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, Swap, Meter, EASE } from '../../components/ui.jsx';
import {
  kpis, adminBookings, statusMeta, statusSteps, zones, slots, slotStyles, adminTabs,
} from '../../data/mock.js';

function Sidebar({ tab, setTab }) {
  return (
    <aside className="w-[212px] shrink-0 border-r border-line bg-ink flex-col justify-between hidden lg:flex">
      <div>
        <div className="flex items-center gap-2.5 h-16 px-5 border-b border-line">
          <div className="w-[30px] h-[30px] bg-teal grid place-items-center shrink-0">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" stroke="#062b27" strokeWidth="2.2" />
            </svg>
          </div>
          <div>
            <div className="font-semibold text-[14px] leading-tight">PARKSAATHI</div>
            <div className="text-[9px] font-bold uppercase tracking-[1.2px] text-teal">Ops console</div>
          </div>
        </div>
        <nav className="p-3 flex flex-col gap-0.5">
          {adminTabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-current={tab === t ? 'page' : undefined}
              className={`h-11 px-3.5 text-left text-[13.5px] font-semibold capitalize transition-colors ${
                tab === t ? 'bg-teal text-deep' : 'text-muted hover:text-white hover:bg-raised'
              }`}
            >
              {t}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3 p-4 border-t border-line">
        <div className="w-9 h-9 bg-teal grid place-items-center text-deep font-bold text-[12px]">OP</div>
        <div>
          <div className="font-semibold text-[13px]">Ops Admin</div>
          <div className="text-[11px] text-dim">Bengaluru hub</div>
        </div>
      </div>
    </aside>
  );
}

function Overview() {
  return (
    <div className="p-5 lg:p-7 flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-px bg-line border border-line">
        {kpis.map((k, i) => (
          <Reveal key={k.label} i={i} className="bg-surface p-5 hover:bg-raised transition-colors">
            <div className="eyebrow-dim mb-3">{k.label}</div>
            <div className="font-bold text-[32px] leading-none" style={{ letterSpacing: '-1px' }}>
              {k.value}
            </div>
            <div className="text-[11.5px] text-teal4 mt-2.5">{k.delta}</div>
          </Reveal>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
        <div className="panel p-5">
          <div className="eyebrow-dim mb-4">Live bookings map</div>
          <div
            className="relative h-[280px] border border-line overflow-hidden"
            style={{ background: 'linear-gradient(160deg,#20333c,#101922)' }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            {/* Clustered counts, not hundreds of pins — this is a triage view */}
            {[
              { n: 12, left: '22%', top: '32%', s: 52 },
              { n: 8, left: '58%', top: '22%', s: 44 },
              { n: 5, left: '44%', top: '62%', s: 38 },
              { n: 3, left: '74%', top: '58%', s: 34 },
            ].map((c, i) => (
              <motion.div
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center bg-teal text-deep font-bold rounded-full"
                style={{ left: c.left, top: c.top, width: c.s, height: c.s, fontSize: c.s / 3.4 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: EASE }}
              >
                {c.n}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <div className="eyebrow-dim">Revenue today</div>
          <div className="text-[11.5px] text-dim mt-1 mb-5">Hourly · ₹ thousands</div>
          <div className="flex items-end gap-2 h-[200px]">
            {[22, 38, 30, 55, 48, 72, 64].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <motion.div
                  className="w-full origin-bottom bg-teal"
                  style={{ height: `${h}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                />
                <span className="text-[10px] text-dim">{10 + i * 2}h</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Bookings() {
  const [sel, setSel] = useState(null);
  const booking = adminBookings.find((b) => b.id === sel) || null;
  const timeline = booking
    ? statusSteps.slice(0, statusSteps.findIndex((x) => x.k === booking.status) + 1)
    : [];

  return (
    <div className="relative">
      <div className="p-5 lg:p-7">
        <div className="border border-line overflow-x-auto">
          <div className="min-w-[820px]">
            <div className="grid grid-cols-[100px_1fr_1fr_110px_120px_100px_90px] gap-4 px-5 py-3 bg-ink border-b border-line eyebrow-dim">
              <span>ID</span><span>Customer</span><span>Vehicle</span>
              <span>Valet</span><span>Status</span><span>Zone</span>
              <span className="text-right">Fare</span>
            </div>
            {adminBookings.map((b, i) => {
              const m = statusMeta[b.status];
              return (
                <Reveal
                  key={b.id}
                  i={i}
                  as="div"
                  className="grid grid-cols-[100px_1fr_1fr_110px_120px_100px_90px] gap-4 px-5 py-4 border-b border-line last:border-b-0 hover:bg-raised transition-colors cursor-pointer items-center"
                  onClick={() => setSel(b.id)}
                >
                  <span className="font-semibold text-[13px]">{b.id}</span>
                  <span className="text-[13px] text-muted truncate">{b.cust}</span>
                  <span className="text-[13px] text-muted truncate">{b.car}</span>
                  <span className="text-[13px] text-muted truncate">{b.valet}</span>
                  <span
                    className="text-[11px] font-bold uppercase tracking-[.5px]"
                    style={{ color: m.fg }}
                  >
                    {m.label}
                  </span>
                  <span className="text-[13px] text-muted truncate">{b.zone}</span>
                  <span className="font-bold text-[13px] text-right">{b.amt}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Side drawer keeps the table underneath intact for fast triage */}
      <AnimatePresence>
        {booking && (
          <>
            <motion.button
              className="absolute inset-0 bg-black/50 cursor-default"
              aria-label="Close details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSel(null)}
            />
            <motion.aside
              className="absolute right-0 top-0 bottom-0 w-[380px] max-w-full bg-surface border-l border-line overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: EASE }}
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-line sticky top-0 bg-surface">
                <div>
                  <div className="font-semibold text-[16px]">{booking.id}</div>
                  <div className="text-[12px] text-dim">{booking.created}</div>
                </div>
                <button onClick={() => setSel(null)} aria-label="Close" className="text-dim hover:text-white text-[20px]">
                  ×
                </button>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-2 gap-px bg-line border border-line mb-5">
                  {[
                    ['Customer', booking.cust],
                    ['Vehicle', booking.car],
                    ['Valet', booking.valet],
                    ['Zone', booking.zone],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-surface p-3">
                      <div className="eyebrow-dim mb-1.5">{k}</div>
                      <div className="text-[13px] font-semibold truncate">{v}</div>
                    </div>
                  ))}
                </div>

                <div className="eyebrow-dim mb-3">Timeline</div>
                {timeline.map((st, i) => (
                  <div key={st.k} className="flex gap-3">
                    <div className="flex flex-col items-center shrink-0">
                      <span
                        className="w-3 h-3"
                        style={{ background: i === timeline.length - 1 ? '#fff' : '#14B8A6' }}
                      />
                      {i < timeline.length - 1 && <span className="w-0.5 flex-1 min-h-[24px] bg-teal" />}
                    </div>
                    <div className="pb-4">
                      <div className="font-semibold text-[13px]">{st.label}</div>
                      <div className="text-[11.5px] text-dim">{st.desc}</div>
                    </div>
                  </div>
                ))}

                <button className="w-full h-11 bg-teal text-deep font-bold text-[12px] uppercase tracking-cta mt-3">
                  Assign valet
                </button>
                <button className="w-full h-11 border border-line text-[12px] font-semibold mt-2 hover:border-dim transition-colors">
                  Contact customer
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Facilities() {
  const counts = slots.reduce(
    (a, s) => ({ ...a, [s.status]: (a[s.status] || 0) + 1 }),
    {}
  );
  return (
    <div className="p-5 lg:p-7">
      <div className="panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <div className="font-semibold text-[16px]">Forum Mall · Level 2</div>
            <div className="text-[12px] text-dim">40 bays · Koramangala</div>
          </div>
          <div className="flex items-center gap-4 text-[11.5px] font-semibold">
            <span className="flex items-center gap-2 text-teal4">
              <span className="w-2.5 h-2.5 bg-[#0f2b22] border border-teal" /> Free {counts.FREE}
            </span>
            <span className="flex items-center gap-2 text-amber">
              <span className="w-2.5 h-2.5 bg-[#2e2712] border border-[#a88326]" /> Reserved {counts.RESERVED}
            </span>
            <span className="flex items-center gap-2 text-[#ee8888]">
              <span className="w-2.5 h-2.5 bg-[#2c1616] border border-[#7a2e2e]" /> Occupied {counts.OCCUPIED}
            </span>
          </div>
        </div>

        {/* A bay grid reads faster than a table for someone standing in the lot */}
        <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-10 gap-1.5">
          {slots.map((s, i) => (
            <motion.button
              key={s.id}
              className={`aspect-square flex flex-col items-center justify-center gap-0.5 text-[8.5px] font-bold border cursor-pointer ${slotStyles[s.status]}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.012, ease: EASE }}
              title={`${s.id} — ${s.status}`}
            >
              <span>{s.id}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PricingRules() {
  return (
    <div className="p-5 lg:p-7 grid lg:grid-cols-[1.2fr_1fr] gap-5">
      <div className="border border-line overflow-x-auto">
        <div className="min-w-[520px]">
          <div className="grid grid-cols-[1.4fr_100px_90px_110px] gap-4 px-5 py-3 bg-ink border-b border-line eyebrow-dim">
            <span>Zone</span><span>Base rate</span><span>Surge</span>
            <span className="text-right">Active bookings</span>
          </div>
          {zones.map((z, i) => (
            <Reveal
              key={z.name}
              i={i}
              className="grid grid-cols-[1.4fr_100px_90px_110px] gap-4 px-5 py-4 border-b border-line last:border-b-0 hover:bg-raised transition-colors items-center"
            >
              <span className="font-semibold text-[13.5px]">{z.name}</span>
              <span className="text-[13px] text-muted">{z.rate}</span>
              <span
                className="text-[13px] font-semibold"
                style={{ color: parseFloat(z.surge) > 1.1 ? '#f6c34b' : '#969696' }}
              >
                {z.surge}
              </span>
              <span className="text-[13px] font-bold text-right">{z.active}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="panel p-5">
        <div className="eyebrow-dim mb-5">Demand share by zone</div>
        {zones.map((z, i) => {
          const total = zones.reduce((a, x) => a + x.active, 0);
          const pct = Math.round((z.active / total) * 100);
          return (
            <div key={z.name} className="mb-4">
              <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                <span>{z.name}</span>
                <span className="text-dim">{pct}%</span>
              </div>
              <Meter pct={pct} delay={i * 0.12} h={5} />
            </div>
          );
        })}
        <button className="w-full h-11 bg-teal text-deep font-bold text-[12px] uppercase tracking-cta mt-3">
          New pricing rule
        </button>
      </div>
    </div>
  );
}

export default function Admin() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="w-full max-w-shell border border-line bg-surface flex min-h-[760px] overflow-hidden">
      <Sidebar tab={tab} setTab={setTab} />
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center justify-between gap-4 h-16 px-5 lg:px-7 border-b border-line bg-ink/90 backdrop-blur-md">
          <div>
            <div className="font-semibold text-[17px] capitalize">{tab}</div>
            <div className="text-[12px] text-dim">Wednesday, 1 July 2026 · Live</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1px] text-teal4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-blip" /> Healthy
            </span>
            <button className="h-9 px-4 border border-line text-[12px] font-semibold hover:border-dim transition-colors">
              Export CSV
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto max-h-[76vh]">
          <AnimatePresence mode="wait">
            <Swap key={tab} k={tab}>
              {tab === 'overview' && <Overview />}
              {tab === 'bookings' && <Bookings />}
              {tab === 'facilities' && <Facilities />}
              {tab === 'pricing' && <PricingRules />}
            </Swap>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
