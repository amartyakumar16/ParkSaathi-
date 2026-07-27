import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Icon, TealButton, Meter, Ring, Pill, Toggle, Reveal, Swap, LiveDot, EASE,
} from '../../components/ui.jsx';
import {
  dashNavItems, dashCopy, statusSteps, sparkTrips, sparkSpend, vehSplit,
  weekBars, parkZones, savedAddresses, vehiclesFull, trips, payMethods, txns,
  tickets, supportLinks, notifications, notifMeta, notifFilters, profilePrefs,
} from '../../data/mock.js';

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------

function Sidebar({ page, setPage, unread }) {
  return (
    <aside className="w-[232px] shrink-0 border-r border-line bg-ink flex-col justify-between hidden lg:flex">
      <div>
        <div className="flex items-center gap-2.5 h-16 px-5 border-b border-line">
          <div className="w-[30px] h-[30px] bg-teal grid place-items-center shrink-0">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" stroke="#062b27" strokeWidth="2.2" />
            </svg>
          </div>
          <span className="font-semibold text-[15px] tracking-[.3px]">PARKSAATHI</span>
        </div>

        <nav className="p-3 flex flex-col gap-0.5">
          {dashNavItems.map((n) => {
            const on = n.key === page;
            return (
              <button
                key={n.key}
                onClick={() => setPage(n.key)}
                aria-current={on ? 'page' : undefined}
                className={`relative flex items-center gap-3 px-3.5 h-11 text-[13.5px] font-semibold transition-colors ${
                  on ? 'bg-teal text-deep' : 'text-muted hover:text-white hover:bg-raised'
                }`}
              >
                <Icon d={n.path} size={18} sw={1.8} />
                {n.label}
                {n.key === 'notifications' && unread > 0 && !on && (
                  <span className="ml-auto w-[18px] h-[18px] grid place-items-center bg-teal text-deep text-[10px] font-bold">
                    {unread}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3 p-4 border-t border-line">
        <div className="w-9 h-9 bg-teal grid place-items-center text-deep font-bold text-[12px] shrink-0">
          AS
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-[13px] truncate">Ananya Sharma</div>
          <div className="text-[11px] text-dim truncate">+91 98765 43210</div>
        </div>
        <button aria-label="Log out" className="text-dim hover:text-white transition-colors">
          <Icon d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" size={16} sw={1.8} />
        </button>
      </div>
    </aside>
  );
}

function TopBar({ page, setPage, unread }) {
  const copy = dashCopy[page];
  return (
    <div className="flex items-center justify-between gap-4 h-16 px-5 lg:px-7 border-b border-line bg-ink/90 backdrop-blur-md sticky top-0 z-10">
      <div className="min-w-0">
        <div className="font-semibold text-[17px] truncate">{copy.title}</div>
        <div className="text-[12px] text-dim truncate">{copy.sub}</div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setPage('notifications')}
          aria-label={`Notifications, ${unread} unread`}
          className="relative w-10 h-10 border border-line grid place-items-center hover:border-dim transition-colors"
        >
          <Icon d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" size={19} className="text-white" />
          {unread > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 grid place-items-center bg-teal text-deep text-[10px] font-bold">
              {unread}
            </span>
          )}
        </button>
        <TealButton className="h-10 px-4 text-[12px] hidden sm:inline-flex">
          Request parking
        </TealButton>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

function ActiveBookingCard() {
  const tracker = statusSteps.slice(0, 6);
  const at = 3;
  return (
    <div className="panel p-5 lg:p-6 flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <LiveDot />
          <span className="eyebrow">Active booking</span>
        </div>
        <span className="text-[12px] text-dim font-semibold">PS-7741</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Route thumbnail — dashed path from valet to you */}
        <div
          className="relative w-[120px] h-[120px] shrink-0 border border-line overflow-hidden"
          style={{ background: 'linear-gradient(160deg,#20333c,#101922)' }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <svg className="absolute inset-0" width="120" height="120">
            <path
              d="M20 96 C 50 74, 66 58, 96 30"
              stroke="#14B8A6"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="2 8"
              className="animate-dash"
            />
          </svg>
          <div className="absolute left-[10px] bottom-[14px] w-6 h-6 bg-teal grid place-items-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" fill="#04201C" />
            </svg>
          </div>
          <div className="absolute right-[14px] top-[18px]">
            <span className="absolute inset-0 -m-2 rounded-full bg-teal/40 animate-pulsering" />
            <div className="relative w-6 h-6 bg-white grid place-items-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" fill="#181818" />
              </svg>
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="font-semibold text-[19px] mb-1">Valet on the way</div>
          <div className="text-[13px] text-teal4 mb-1">ETA 4 min · Forum Mall</div>
          <div className="text-[12.5px] text-dim mb-5">Rahul K. · ★ 4.9 · Maruti Swift</div>

          <div className="flex items-center gap-1">
            {tracker.map((t, i) => (
              <div key={t.k} className="flex items-center gap-1 flex-1 last:flex-none">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ background: i < at ? '#14B8A6' : i === at ? '#fff' : '#303030' }}
                />
                {i < tracker.length - 1 && (
                  <span
                    className="flex-1 h-0.5"
                    style={{ background: i < at ? '#14B8A6' : '#303030' }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 text-[11px] font-semibold text-white">
            {statusSteps[at].label}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-linesoft">
        <div className="border border-line px-4 py-2.5">
          <div className="eyebrow-dim mb-1">Pickup OTP</div>
          <div className="font-bold text-[22px] tracking-[4px] text-teal">4827</div>
        </div>
        <button className="flex items-center gap-2 h-11 px-4 border border-line text-[13px] font-semibold hover:border-dim transition-colors">
          <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" size={16} className="text-teal" />
          Message valet
        </button>
      </div>
    </div>
  );
}

function QuickRequest() {
  return (
    <div
      className="relative overflow-hidden border border-line p-6 flex flex-col justify-between min-h-[220px]"
      style={{ background: 'radial-gradient(120% 100% at 20% 0%, #234a5c, #101d24 70%)' }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative font-medium text-[24px] leading-[1.2]" style={{ letterSpacing: '-.5px' }}>
        Need parking
        <br />
        somewhere new?
      </div>
      <TealButton className="relative h-11 px-5 text-[12px] self-start mt-6">
        New booking →
      </TealButton>
    </div>
  );
}

function StatCard({ label, value, sub, children, i }) {
  return (
    <Reveal i={i} className="panel p-5 hover:bg-raised transition-colors">
      <div className="eyebrow-dim mb-3.5">{label}</div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="font-bold text-[28px] leading-none" style={{ letterSpacing: '-.8px' }}>
            {value}
          </div>
          {sub && <div className="text-[11.5px] text-dim mt-2">{sub}</div>}
        </div>
        {children}
      </div>
    </Reveal>
  );
}

function Spark({ bars, color = '#14B8A6' }) {
  return (
    <div className="flex items-end gap-[3px] h-10 shrink-0">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-[5px] origin-bottom"
          style={{ background: color, height: `${h}%` }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.05, ease: EASE }}
        />
      ))}
    </div>
  );
}

function Overview() {
  return (
    <div className="p-5 lg:p-7 flex flex-col gap-5">
      <div className="grid lg:grid-cols-[1.7fr_1fr] gap-5">
        <ActiveBookingCard />
        <QuickRequest />
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard i={0} label="Trips this month" value="14" sub="+3 vs last month">
          <Spark bars={sparkTrips} />
        </StatCard>
        <StatCard i={1} label="Spent this month" value="₹4,280" sub="Avg ₹305 / trip">
          <Spark bars={sparkSpend} color="#2DD4BF" />
        </StatCard>
        <StatCard i={2} label="Hours saved" value="18h" sub="≈ 36 circles avoided">
          <Ring pct={75} label="75%" />
        </StatCard>
        <Reveal i={3} className="panel p-5 hover:bg-raised transition-colors">
          <div className="eyebrow-dim mb-3.5">Vehicle usage</div>
          <div className="font-bold text-[28px] leading-none mb-3" style={{ letterSpacing: '-.8px' }}>
            3<span className="text-[13px] text-dim font-semibold"> cars</span>
          </div>
          <div className="flex h-1.5 mb-3">
            {vehSplit.map((v, i) => (
              <motion.div
                key={v.name}
                style={{ background: v.color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${v.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: EASE }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {vehSplit.map((v) => (
              <span key={v.name} className="flex items-center gap-1.5 text-[11px] text-muted">
                <span className="w-2 h-2" style={{ background: v.color }} />
                {v.name} {v.pct}%
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="panel p-5">
          <div className="flex items-center justify-between mb-6">
            <span className="eyebrow-dim">Spend · last 8 weeks</span>
            <span className="text-[12px] text-dim">₹6,610 total</span>
          </div>
          <div className="flex items-end gap-2 h-[150px]">
            {weekBars.map((w, i) => (
              <div key={w.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] text-dim opacity-0 group-hover:opacity-100 transition-opacity">
                  {w.v}
                </span>
                <motion.div
                  className="w-full origin-bottom"
                  style={{ background: w.top ? '#2DD4BF' : '#1d7a6e', height: `${w.h}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                />
                <span className="text-[10px] text-dim">{w.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <div className="eyebrow-dim mb-5">Where you park most</div>
          <div className="flex flex-col gap-4">
            {parkZones.map((z, i) => (
              <div key={z.name}>
                <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                  <span className="text-white">{z.name}</span>
                  <span className="text-dim">{z.pct}%</span>
                </div>
                <Meter pct={z.pct} delay={i * 0.12} h={5} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="eyebrow-dim">Saved addresses</span>
          <button className="text-[12px] text-teal font-semibold">Add address</button>
        </div>
        <div className="grid sm:grid-cols-3 gap-px bg-line border border-line">
          {savedAddresses.map((a) => (
            <div key={a.label} className="bg-surface p-4 hover:bg-raised transition-colors">
              <div className="eyebrow text-teal mb-2">{a.label}</div>
              <div className="text-[13px] text-muted leading-[1.45]">{a.addr}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

function Notifications({ read, setRead, filter, setFilter }) {
  const list = useMemo(() => {
    let items = notifications.map((n) => ({ ...n, unread: read ? false : n.unread }));
    if (filter === 'unread') items = items.filter((n) => n.unread);
    else if (filter !== 'all') items = items.filter((n) => n.type === filter);
    return ['Today', 'Yesterday', 'Earlier this week']
      .map((g) => ({ name: g, items: items.filter((n) => n.group === g) }))
      .filter((g) => g.items.length);
  }, [read, filter]);

  return (
    <div className="p-5 lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex gap-0 border border-line">
          {notifFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`h-9 px-4 text-[12px] font-semibold transition-colors ${
                filter === f.key ? 'bg-teal text-deep' : 'text-muted hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button onClick={() => setRead(true)} className="text-[12.5px] text-teal font-semibold">
          Mark all as read
        </button>
      </div>

      {list.length === 0 ? (
        <div className="panel px-6 py-14 text-center">
          <div className="font-semibold text-[15px] mb-1.5">Nothing here yet</div>
          <div className="text-[13px] text-muted">
            Switch filters, or book a trip — updates land here as they happen.
          </div>
        </div>
      ) : (
        list.map((g) => (
          <div key={g.name} className="mb-6">
            <div className="eyebrow-dim mb-3">{g.name}</div>
            <div className="border border-line">
              {g.items.map((n, i) => {
                const m = notifMeta[n.type];
                return (
                  <Reveal
                    key={n.title + i}
                    i={i}
                    className={`flex gap-4 p-4 border-b border-line last:border-b-0 transition-colors hover:bg-raised ${
                      n.unread ? 'bg-surface' : 'bg-ink'
                    }`}
                  >
                    <div
                      className="w-9 h-9 grid place-items-center shrink-0"
                      style={{ background: m.bg, color: m.color }}
                    >
                      <Icon d={m.path} size={18} sw={1.6} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[14px]">{n.title}</span>
                        {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-teal" />}
                      </div>
                      <div className="text-[13px] text-muted leading-[1.5] mt-1">{n.desc}</div>
                    </div>
                    <span className="text-[11.5px] text-dim shrink-0 whitespace-nowrap">{n.time}</span>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vehicles / Trips / Payments / Support / Profile
// ---------------------------------------------------------------------------

function Vehicles() {
  return (
    <div className="p-5 lg:p-7">
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {vehiclesFull.map((v, i) => (
          <Reveal key={v.plate} i={i} className="panel p-5 hover:bg-raised transition-colors">
            <div className="flex items-start justify-between mb-5">
              <div className="w-11 h-11 bg-[#0f2b22] grid place-items-center text-teal">
                <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5ZM7.5 14h.01M16.5 14h.01" size={22} sw={1.6} />
              </div>
              {v.primary && <Pill color="#04201C" bg="#14B8A6">Primary</Pill>}
            </div>
            <div className="font-semibold text-[17px] mb-1">{v.name}</div>
            <div className="text-[13px] text-muted tracking-[.5px] mb-4">{v.plate}</div>
            <div className="grid grid-cols-3 gap-px bg-line border border-line">
              {[
                ['Type', v.type],
                ['Colour', v.color],
                ['Trips', v.trips],
              ].map(([k, val]) => (
                <div key={k} className="bg-surface px-2.5 py-3">
                  <div className="text-[9.5px] uppercase tracking-[.8px] text-dim font-semibold mb-1">{k}</div>
                  <div className="text-[12.5px] font-semibold truncate">{val}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 h-9 border border-line text-[12px] font-semibold hover:border-dim transition-colors">
                Edit
              </button>
              <button className="flex-1 h-9 border border-line text-[12px] font-semibold text-[#ee8888] hover:border-[#7a2e2e] transition-colors">
                Remove
              </button>
            </div>
          </Reveal>
        ))}

        <Reveal
          i={3}
          className="border border-dashed border-line grid place-items-center min-h-[220px] hover:border-teal transition-colors cursor-pointer"
        >
          <div className="text-center">
            <div className="w-11 h-11 border border-line grid place-items-center mx-auto mb-3 text-teal">
              <Icon d="M12 5v14M5 12h14" size={22} sw={2} />
            </div>
            <div className="font-semibold text-[14px] mb-1">Add a vehicle</div>
            <div className="text-[12.5px] text-dim">Plate, type and colour — that&apos;s it.</div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Trips() {
  return (
    <div className="p-5 lg:p-7">
      <div className="border border-line">
        <div className="hidden md:grid grid-cols-[1fr_140px_100px_120px_90px] gap-4 px-5 py-3 bg-ink border-b border-line eyebrow-dim">
          <span>Trip</span>
          <span>When</span>
          <span>Car</span>
          <span>Valet</span>
          <span className="text-right">Fare</span>
        </div>
        {trips.map((t, i) => (
          <Reveal
            key={t.id}
            i={i}
            className="grid md:grid-cols-[1fr_140px_100px_120px_90px] gap-2 md:gap-4 px-5 py-4 border-b border-line last:border-b-0 hover:bg-raised transition-colors items-center"
          >
            <div className="min-w-0">
              <div className="font-semibold text-[14px] truncate">{t.place}</div>
              <div className="text-[11.5px] text-dim">{t.id}</div>
            </div>
            <div className="text-[12.5px] text-muted">{t.date}</div>
            <div className="text-[12.5px] text-muted">{t.car}</div>
            <div className="text-[12.5px] text-muted flex items-center gap-1.5">
              {t.valet}
              <span className="text-amber">{'★'.repeat(t.rating)}</span>
            </div>
            <div className="font-bold text-[14px] md:text-right">{t.amount}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Payments() {
  return (
    <div className="p-5 lg:p-7 grid lg:grid-cols-[1fr_1.3fr] gap-5">
      <div>
        <div className="eyebrow-dim mb-3">Methods</div>
        <div className="flex flex-col gap-3">
          {payMethods.map((m, i) => (
            <Reveal key={m.label} i={i} className="panel p-4 flex items-center gap-4 hover:bg-raised transition-colors">
              <div className="w-14 h-9 border border-line grid place-items-center text-[10px] font-bold tracking-[.5px] text-teal shrink-0">
                {m.kind}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-[13.5px] truncate">{m.label}</div>
                <div className="text-[11.5px] text-dim truncate">{m.sub}</div>
              </div>
              {m.primary && <Pill color="#04201C" bg="#14B8A6">Default</Pill>}
            </Reveal>
          ))}
          <button className="h-11 border border-dashed border-line text-[12.5px] font-semibold text-teal hover:border-teal transition-colors">
            + Add a method
          </button>
        </div>
      </div>

      <div>
        <div className="eyebrow-dim mb-3">Transactions</div>
        <div className="border border-line">
          {txns.map((t, i) => (
            <Reveal
              key={t.desc}
              i={i}
              className="flex items-center gap-4 px-4 py-3.5 border-b border-line last:border-b-0 hover:bg-raised transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-[13.5px] truncate">{t.desc}</div>
                <div className="text-[11.5px] text-dim">{t.date} · {t.method}</div>
              </div>
              <div
                className="font-bold text-[14px] shrink-0"
                style={{ color: t.amount.startsWith('+') ? '#14B8A6' : '#fff' }}
              >
                {t.amount}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function Support() {
  return (
    <div className="p-5 lg:p-7 grid lg:grid-cols-[1.4fr_1fr] gap-5">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="eyebrow-dim">Your tickets</span>
          <button className="text-[12.5px] text-teal font-semibold">New ticket</button>
        </div>
        <div className="flex flex-col gap-3">
          {tickets.map((t, i) => (
            <Reveal key={t.id} i={i} className="panel p-4 hover:bg-raised transition-colors">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-semibold text-[14px]">{t.subject}</span>
                {t.status === 'OPEN' ? (
                  <Pill color="#f6c34b" bg="#2e2712" border="#a88326">Open</Pill>
                ) : (
                  <Pill color="#4fd6c4" bg="#0f2b22" border="#14563f">Resolved</Pill>
                )}
              </div>
              <div className="text-[13px] text-muted leading-[1.5] mb-3">{t.msg}</div>
              <div className="text-[11.5px] text-dim">{t.id} · {t.date}</div>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <div className="eyebrow-dim mb-3">Common questions</div>
        <div className="border border-line mb-5">
          {supportLinks.map((l) => (
            <button
              key={l}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 border-b border-line last:border-b-0 text-left text-[13.5px] hover:bg-raised transition-colors"
            >
              {l}
              <span className="text-dim">›</span>
            </button>
          ))}
        </div>
        <div className="panel p-5">
          <div className="font-semibold text-[15px] mb-1.5">Still stuck?</div>
          <div className="text-[13px] text-muted leading-[1.5] mb-4">
            Our Bengaluru support desk answers in under 10 minutes, 7am–midnight.
          </div>
          <TealButton className="h-10 px-4 text-[12px]">Start a chat</TealButton>
        </div>
      </div>
    </div>
  );
}

function Profile() {
  const [prefs, setPrefs] = useState(profilePrefs);
  const toggle = (i) =>
    setPrefs((p) => p.map((x, j) => (j === i ? { ...x, on: !x.on } : x)));

  return (
    <div className="p-5 lg:p-7 grid lg:grid-cols-[1.2fr_1fr] gap-5">
      <div className="panel p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-linesoft">
          <div className="w-14 h-14 bg-teal grid place-items-center text-deep font-bold text-[18px]">
            AS
          </div>
          <div>
            <div className="font-semibold text-[18px]">Ananya Sharma</div>
            <div className="text-[13px] text-dim">Member since March 2025</div>
          </div>
        </div>

        {[
          ['Full name', 'Ananya Sharma'],
          ['Mobile', '+91 98765 43210'],
          ['Email', 'ananya@example.com'],
          ['GST (optional)', '29ABCDE1234F1Z5'],
        ].map(([label, val]) => (
          <div key={label} className="mb-4">
            <label className="block eyebrow-dim mb-2">{label}</label>
            <div className="flex items-center border border-line bg-ink px-3.5 h-11 text-[14px] focus-within:border-teal transition-colors">
              <input
                defaultValue={val}
                aria-label={label}
                className="flex-1 bg-transparent border-0 outline-none text-white"
              />
            </div>
          </div>
        ))}

        <TealButton className="h-11 px-5 text-[12px] mt-2">Save changes</TealButton>
      </div>

      <div className="flex flex-col gap-5">
        <div className="panel p-5">
          <div className="eyebrow-dim mb-4">Preferences</div>
          {prefs.map((p, i) => (
            <div
              key={p.label}
              className="flex items-center justify-between gap-4 py-3 border-b border-linesoft last:border-b-0"
            >
              <span className="text-[13.5px]">{p.label}</span>
              <Toggle on={p.on} onChange={() => toggle(i)} label={p.label} />
            </div>
          ))}
        </div>

        <div className="panel p-5">
          <div className="eyebrow-dim mb-4">Saved addresses</div>
          {savedAddresses.map((a) => (
            <div key={a.label} className="py-3 border-b border-linesoft last:border-b-0">
              <div className="text-[12.5px] font-semibold text-teal mb-1">{a.label}</div>
              <div className="text-[13px] text-muted">{a.addr}</div>
            </div>
          ))}
        </div>

        <button className="h-11 border border-line text-[12.5px] font-semibold text-[#ee8888] hover:border-[#7a2e2e] transition-colors">
          Log out
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

export default function Dashboard() {
  const [page, setPage] = useState('home');
  const [read, setRead] = useState(false);
  const [filter, setFilter] = useState('all');
  const unread = read ? 0 : notifications.filter((n) => n.unread).length;

  return (
    <div className="w-full max-w-shell border border-line bg-surface flex min-h-[760px] overflow-hidden">
      <Sidebar page={page} setPage={setPage} unread={unread} />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar page={page} setPage={setPage} unread={unread} />
        <div className="flex-1 overflow-y-auto max-h-[76vh]">
          <AnimatePresence mode="wait">
            <Swap key={page} k={page}>
              {page === 'home' && <Overview />}
              {page === 'notifications' && (
                <Notifications read={read} setRead={setRead} filter={filter} setFilter={setFilter} />
              )}
              {page === 'vehicles' && <Vehicles />}
              {page === 'history' && <Trips />}
              {page === 'payments' && <Payments />}
              {page === 'support' && <Support />}
              {page === 'profile' && <Profile />}
            </Swap>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
