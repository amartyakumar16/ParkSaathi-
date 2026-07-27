import { motion } from 'framer-motion';

// ---------------------------------------------------------------------------
// Primitives shared by all five surfaces. Everything is square-cornered and
// hairline-bordered — the "parking bay" grammar the whole product is built on.
// ---------------------------------------------------------------------------

/** Stroked 24×24 icon. Pass a path `d` from the data layer. */
export function Icon({ d, size = 20, sw = 1.7, className = '', fill = 'none', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The ParkSaathi pin mark. */
export function Logo({ size = 32, label = 'PARKSAATHI', showText = true, glow = false }) {
  return (
    <div className="flex items-center gap-[11px]">
      <div
        className={`grid place-items-center bg-teal shrink-0 ${glow ? 'animate-glow' : ''}`}
        style={{ width: size, height: size }}
      >
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
            stroke="#062b27"
            strokeWidth="2.1"
          />
          <circle cx="12" cy="10" r="2.3" fill="#062b27" />
        </svg>
      </div>
      {showText && (
        <span className="font-semibold text-base tracking-[.4px]">{label}</span>
      )}
    </div>
  );
}

/** Primary action. The light sweep marks it as the one thing to press. */
export function TealButton({ children, className = '', sweep = true, ...rest }) {
  return (
    <button className={`btn-teal ${className}`} {...rest}>
      {sweep && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-[34%] animate-sweep pointer-events-none"
          style={{
            background: 'linear-gradient(90deg,transparent,#ffffff66,transparent)',
            transform: 'skewX(-18deg)',
          }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}

export function GhostButton({ children, className = '', ...rest }) {
  return (
    <button className={`btn-ghost ${className}`} {...rest}>
      {children}
    </button>
  );
}

/** Section eyebrow + heading pair. */
export function SectionHead({ eyebrow, title, className = '' }) {
  return (
    <div className={className}>
      <div className="eyebrow mb-3.5">{eyebrow}</div>
      <h2 className="h-section">{title}</h2>
    </div>
  );
}

/** Small teal "Live" pulse used wherever data is streaming. */
export function LiveDot({ className = '' }) {
  return (
    <span
      className={`w-[7px] h-[7px] rounded-full bg-teal animate-blip shrink-0 ${className}`}
    />
  );
}

/** The perspective floor grid — recurring background motif. */
export function FloorGrid({ height = '62%', size = 64 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute left-1/2 bottom-0 w-[280%] floor-grid"
        style={{
          height,
          backgroundSize: `${size}px ${size}px`,
          transform: 'translateX(-50%) perspective(560px) rotateX(68deg)',
          transformOrigin: 'bottom',
        }}
      />
    </div>
  );
}

/** Headlight streak crossing the frame. */
export function Streak({ top = '52%', width = '34%', h = 3, delay = '0s', dur = '3.6s' }) {
  return (
    <div
      aria-hidden="true"
      className="absolute left-0 animate-streak pointer-events-none"
      style={{
        top,
        width,
        height: h,
        filter: `blur(${h > 3 ? 2 : 1}px)`,
        background: 'linear-gradient(90deg,transparent,#7fe9dd,transparent)',
        animationDelay: delay,
        animationDuration: dur,
      }}
    />
  );
}

// --- motion presets -------------------------------------------------------
// One easing curve everywhere so every surface feels like the same product.
export const EASE = [0.2, 0.7, 0.3, 1];

export const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: EASE },
  }),
};

export const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, i = 0, className = '', as = 'div', ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      variants={rise}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Screen-to-screen transition used inside the phone frame and dashboard. */
export function Swap({ k, children, className = '' }) {
  return (
    <motion.div
      key={k}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Animated horizontal meter. */
export function Meter({ pct, color = '#14B8A6', delay = 0, h = 6, track = '#242424' }) {
  return (
    <div style={{ height: h, background: track }} className="w-full overflow-hidden">
      <motion.div
        className="h-full origin-left"
        style={{ background: color }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: pct / 100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      />
    </div>
  );
}

/** Ring gauge — used for "hours saved" and the login stat card. */
export function Ring({ pct, size = 44, label, stroke = 3.5 }) {
  const dash = 94;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 36 36" className="-rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" stroke="#ffffff1a" strokeWidth={stroke} />
        <motion.circle
          cx="18"
          cy="18"
          r="15"
          fill="none"
          stroke="#14B8A6"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={dash}
          initial={{ strokeDashoffset: dash }}
          whileInView={{ strokeDashoffset: dash - (dash * pct) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
        />
      </svg>
      {label && (
        <span className="absolute inset-0 grid place-items-center font-bold text-[12px]">
          {label}
        </span>
      )}
    </div>
  );
}

/** Status pill for admin tables and ticket lists. */
export function Pill({ children, color = '#14B8A6', bg = 'transparent', border }) {
  return (
    <span
      className="text-[9px] font-bold uppercase tracking-[.5px] px-[9px] py-1 whitespace-nowrap"
      style={{ color, background: bg, border: border ? `1px solid ${border}` : 'none' }}
    >
      {children}
    </span>
  );
}

/** Toggle switch — profile preferences. */
export function Toggle({ on, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`w-[42px] h-6 rounded-full p-0.5 flex transition-colors duration-200 ${
        on ? 'bg-teal justify-end' : 'bg-line justify-start'
      }`}
    >
      <motion.span layout transition={{ duration: 0.2, ease: EASE }} className="w-5 h-5 rounded-full bg-white block" />
    </button>
  );
}

/** Empty state — an invitation to act, never a shrug. */
export function EmptyState({ title, hint, action }) {
  return (
    <div className="panel px-6 py-14 text-center">
      <div className="mx-auto mb-4 w-10 h-10 border border-line grid place-items-center text-dim">
        <Icon d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      </div>
      <div className="font-semibold text-[15px] mb-1.5">{title}</div>
      <div className="text-[13px] text-muted max-w-[320px] mx-auto">{hint}</div>
      {action}
    </div>
  );
}
