import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon, TealButton, Swap, LiveDot, EASE } from '../../components/ui.jsx';

// ---------------------------------------------------------------------------
// Valet companion. One task per screen — a valet reads this mid-walk, glancing.
// Same app shell as the customer app, gated on role=VALET.
// ---------------------------------------------------------------------------

function Frame({ children, step }) {
  return (
    <div className="flex justify-center py-2">
      <div className="w-[390px] max-w-full h-[800px] border border-line bg-ink flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 h-14 border-b border-line shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-teal grid place-items-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" stroke="#062b27" strokeWidth="2.2" />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-[13px] leading-tight">Rahul K.</div>
              <div className="text-[9.5px] font-bold uppercase tracking-[1.1px] text-teal">Valet mode</div>
            </div>
          </div>
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1px] text-teal4">
            <LiveDot /> On duty
          </span>
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <Swap key={step} k={step}>{children}</Swap>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function TaskScreen({ next }) {
  return (
    <div className="px-5 py-5">
      <div className="eyebrow-dim mb-3">Next task · 1 of 3</div>

      <div className="panel overflow-hidden mb-4">
        <div
          className="relative h-[130px]"
          style={{ background: 'linear-gradient(160deg,#20333c,#101922)' }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div className="absolute left-4 bottom-4 flex items-end gap-3">
            <div className="w-14 h-14 bg-[#0f2b22] border border-teal grid place-items-center text-teal">
              <Icon d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5ZM7.5 14h.01M16.5 14h.01" size={30} sw={1.5} />
            </div>
            <div>
              <div className="font-semibold text-[16px]">Maruti Swift</div>
              <div className="text-[12px] text-teal4 tracking-[.5px]">KA 01 AB 1234</div>
            </div>
          </div>
          <span className="absolute right-4 top-4 text-[10px] font-bold uppercase tracking-[.8px] bg-teal text-deep px-2.5 py-1">
            Pickup
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-start gap-3 pb-4 border-b border-linesoft">
            <Icon d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" size={19} sw={1.8} className="text-teal shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[14px]">Forum Mall, Gate 2</div>
              <div className="text-[12px] text-dim">Koramangala 5th Block · 1.2 km away</div>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-4">
            <div className="w-9 h-9 bg-teal grid place-items-center text-deep font-bold text-[12px] shrink-0">
              AS
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-[13.5px]">Ananya Sharma</div>
              <div className="text-[11.5px] text-dim">Waiting since 2 min</div>
            </div>
            <button aria-label="Call customer" className="w-9 h-9 border border-line grid place-items-center text-teal">
              <Icon d="M4 5l5-1 2 5-3 2a13 13 0 0 0 6 6l2-3 5 2-1 5A17 17 0 0 1 2 7Z" size={18} sw={1.6} />
            </button>
          </div>
        </div>
      </div>

      <button className="w-full py-4 border border-line font-bold text-[13px] uppercase tracking-cta mb-3 hover:border-teal hover:text-teal transition-colors">
        Navigate in Maps
      </button>
      <TealButton onClick={next} className="w-full py-4 text-[13px]">
        Arrived — verify OTP
      </TealButton>
    </div>
  );
}

function OtpScreen({ next, back }) {
  const [code, setCode] = useState('');
  const ok = code === '4827';

  return (
    <div className="px-5 py-5">
      <button onClick={back} className="text-muted text-[11px] font-semibold uppercase tracking-[1px] mb-5">
        ← Back to task
      </button>

      <div className="font-medium text-[24px] mb-1.5" style={{ letterSpacing: '-.5px' }}>
        Verify the handover
      </div>
      <p className="text-[13px] text-muted leading-[1.5] mb-6">
        Scan the customer&apos;s QR, or type the four digits they read out. Code for this demo is 4827.
      </p>

      {/* Scanner viewport */}
      <div className="relative aspect-square border border-teal bg-ink overflow-hidden mb-5">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(#14b8a618 1px,transparent 1px),linear-gradient(90deg,#14b8a618 1px,transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {['left-3 top-3 border-l-2 border-t-2', 'right-3 top-3 border-r-2 border-t-2',
          'left-3 bottom-3 border-l-2 border-b-2', 'right-3 bottom-3 border-r-2 border-b-2'].map((c) => (
          <span key={c} className={`absolute w-8 h-8 border-teal ${c}`} />
        ))}
        <motion.div
          className="absolute left-3 right-3 h-0.5 bg-teal"
          style={{ boxShadow: '0 0 14px 2px rgba(20,184,166,.7)' }}
          animate={{ top: ['14px', 'calc(100% - 14px)'] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </div>

      <label className="block eyebrow-dim mb-2.5">Or enter the code</label>
      <input
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
        inputMode="numeric"
        placeholder="0000"
        aria-label="Pickup code"
        className={`w-full h-16 bg-ink border text-center font-bold text-[30px] tracking-[10px] outline-none transition-colors mb-4 ${
          ok ? 'border-teal text-teal' : 'border-line text-white focus:border-teal'
        }`}
      />

      <TealButton
        onClick={next}
        disabled={!ok}
        className={`w-full py-4 text-[13px] ${!ok ? 'opacity-40 pointer-events-none' : ''}`}
      >
        Confirm pickup
      </TealButton>
    </div>
  );
}

function InspectionScreen({ next, back }) {
  const [photos, setPhotos] = useState([false, false, false, false]);
  const labels = ['Front', 'Rear', 'Left side', 'Right side'];
  const done = photos.filter(Boolean).length;

  return (
    <div className="px-5 py-5">
      <button onClick={back} className="text-muted text-[11px] font-semibold uppercase tracking-[1px] mb-5">
        ← Back
      </button>

      <div className="font-medium text-[24px] mb-1.5" style={{ letterSpacing: '-.5px' }}>
        Vehicle inspection
      </div>
      <p className="text-[13px] text-muted leading-[1.5] mb-6">
        Four photos, odometer and fuel. This is what settles any dispute later — take your time.
      </p>

      <div className="eyebrow-dim mb-3">Photos · {done} of 4</div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {labels.map((l, i) => (
          <button
            key={l}
            onClick={() => setPhotos((p) => p.map((x, j) => (j === i ? !x : x)))}
            className={`aspect-[4/3] border grid place-items-center transition-colors ${
              photos[i] ? 'border-teal bg-[#0f2b22]' : 'border-dashed border-line hover:border-dim'
            }`}
          >
            <div className="text-center">
              <div className={photos[i] ? 'text-teal' : 'text-dim'}>
                <Icon
                  d={
                    photos[i]
                      ? 'M5 13l4 4L19 7'
                      : 'M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8ZM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z'
                  }
                  size={24}
                  sw={photos[i] ? 3 : 1.6}
                  className="mx-auto"
                />
              </div>
              <div className={`text-[11.5px] font-semibold mt-2 ${photos[i] ? 'text-teal4' : 'text-dim'}`}>
                {l}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block eyebrow-dim mb-2">Odometer (km)</label>
          <input
            defaultValue="42,180"
            aria-label="Odometer reading"
            className="w-full h-12 bg-ink border border-line px-3.5 text-[15px] font-semibold outline-none focus:border-teal transition-colors"
          />
        </div>
        <div>
          <label className="block eyebrow-dim mb-2">Fuel level</label>
          <select
            defaultValue="3/4"
            aria-label="Fuel level"
            className="w-full h-12 bg-ink border border-line px-3 text-[15px] font-semibold outline-none focus:border-teal transition-colors"
          >
            {['Empty', '1/4', '1/2', '3/4', 'Full'].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      <label className="block eyebrow-dim mb-2">Damage notes</label>
      <textarea
        rows={3}
        placeholder="Existing scratch on rear bumper, left side."
        aria-label="Damage notes"
        className="w-full bg-ink border border-line p-3.5 text-[13.5px] outline-none focus:border-teal transition-colors resize-none mb-5 placeholder:text-dim"
      />

      <TealButton onClick={next} className="w-full py-4 text-[13px]">
        Submit &amp; drive to bay
      </TealButton>
    </div>
  );
}

function DoneScreen({ restart }) {
  return (
    <div className="px-5 py-10 h-full flex flex-col items-center justify-center text-center">
      <motion.div
        className="w-20 h-20 bg-teal grid place-items-center mb-6"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <Icon d="M5 13l4 4L19 7" size={40} sw={2.6} className="text-deep" />
      </motion.div>

      <div className="font-medium text-[26px] mb-2" style={{ letterSpacing: '-.6px' }}>
        Parked at L2-14
      </div>
      <p className="text-[13.5px] text-muted leading-[1.55] max-w-[280px] mb-8">
        Ananya has been notified and the trip clock has started. Your next task is 900 m away.
      </p>

      <div className="w-full panel p-4 mb-4 text-left">
        <div className="eyebrow-dim mb-3">This task</div>
        {[
          ['Booking', 'PS-7741'],
          ['Vehicle', 'Swift · KA 01 AB 1234'],
          ['Bay', 'Forum Mall · L2-14'],
          ['Earned', '₹68'],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-1.5 text-[13px]">
            <span className="text-dim">{k}</span>
            <span className="font-semibold">{v}</span>
          </div>
        ))}
      </div>

      <TealButton onClick={restart} className="w-full py-4 text-[13px]">
        Next task →
      </TealButton>
    </div>
  );
}

export default function Valet() {
  const [step, setStep] = useState('task');

  return (
    <Frame step={step}>
      {step === 'task' && <TaskScreen next={() => setStep('otp')} />}
      {step === 'otp' && <OtpScreen next={() => setStep('inspection')} back={() => setStep('task')} />}
      {step === 'inspection' && (
        <InspectionScreen next={() => setStep('done')} back={() => setStep('otp')} />
      )}
      {step === 'done' && <DoneScreen restart={() => setStep('task')} />}
    </Frame>
  );
}
