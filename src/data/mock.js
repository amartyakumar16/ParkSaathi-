// ---------------------------------------------------------------------------
// Mock data. Every shape here mirrors a collection from the backend PRD, so
// swapping to real API responses is a matter of replacing the import, not the
// components that consume it.
// ---------------------------------------------------------------------------

export const navLinks = ['How it works', 'Pricing', 'Service areas', 'Safety'];

export const specs = [
  { value: '90', unit: 's', label: 'Avg. valet match' },
  { value: '4.9', unit: '★', label: '12,000+ ratings' },
  { value: '12', unit: '', label: 'Live service zones' },
  { value: '100', unit: '%', label: 'Insured trips' },
];

export const steps = [
  {
    n: '01',
    title: 'Drop a pin',
    desc: 'Set your pickup — a mall gate, office, restaurant. Anywhere inside a zone.',
    icon: 'M12 22s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11ZM12 10h.01',
  },
  {
    n: '02',
    title: 'Pick your car',
    desc: 'Choose a saved vehicle and duration. Get an instant, itemised estimate.',
    icon: 'M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z',
  },
  {
    n: '03',
    title: 'Hand over keys',
    desc: 'A verified valet arrives in minutes. Confirm with your OTP and go.',
    icon: 'M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM11 11l-7 7v3h3l7-7',
  },
  {
    n: '04',
    title: 'Get it back',
    desc: 'Request your car anytime, track it live, we return it to you.',
    icon: 'M4 12a8 8 0 1 1 8 8M4 12v5m0-5h5',
  },
];

export const marquee = ['REQUEST', 'TRACK', 'PARK', 'RETURN'];

export const pricing = [
  {
    type: 'Hatchback',
    price: '₹40',
    unit: '/hr',
    note: 'Swift, i10, Baleno & similar',
    light: true,
    features: ['₹99 base fee', 'Free 10-min grace', 'Fully insured'],
  },
  {
    type: 'Sedan / SUV',
    price: '₹55',
    unit: '/hr',
    note: 'City, Creta, Verna & similar',
    light: false,
    features: ['₹99 base fee', 'Free 10-min grace', 'Priority valet match'],
  },
  {
    type: 'Premium',
    price: '₹85',
    unit: '/hr',
    note: 'BMW, Audi, Mercedes & similar',
    light: true,
    features: ['₹149 base fee', 'Senior valets only', 'Enhanced insurance'],
  },
];

export const testimonials = [
  {
    quote:
      'I stopped budgeting twenty minutes for parking. Drop the car at the gate, walk in, done. It changed how I plan an evening out.',
    initials: 'AS',
    name: 'Ananya S.',
    role: 'Product designer',
  },
  {
    quote:
      'Manyata Tech Park used to cost me half an hour a day. Now the car is waiting downstairs by the time I reach the lobby.',
    initials: 'RV',
    name: 'Rohan V.',
    role: 'Engineering manager',
  },
  {
    quote:
      'Used it for a hospital visit when I was stressed about everything else. Dropped the car at the gate and walked straight in.',
    initials: 'MK',
    name: 'Meera K.',
    role: 'Architect',
  },
];

export const faqs = [
  {
    q: 'Who actually parks my car?',
    a: 'Background-verified, trained ParkSaathi valets. Each one is KYC-checked, rated after every trip, and tracked live from pickup to return.',
  },
  {
    q: 'What if my car is damaged?',
    a: 'Every trip is insured. We capture a digital inspection — photos, odometer and fuel level — at both pickup and return, so any dispute is resolved fairly and fast.',
  },
  {
    q: 'How is the fare calculated?',
    a: 'A small base fee plus an hourly rate based on your vehicle type and zone. Peak-time surge may apply and is always shown before you confirm, never after.',
  },
  {
    q: 'How fast does a valet arrive?',
    a: 'In active zones the average match-and-arrive time is under 5 minutes. You see a live ETA the moment your request is accepted.',
  },
  {
    q: 'Is my payment information safe?',
    a: 'Payments run through Razorpay with bank-grade encryption. ParkSaathi never stores your card or UPI credentials.',
  },
];

export const footerCols = [
  { title: 'Product', links: ['How it works', 'Pricing', 'Service areas'] },
  { title: 'Company', links: ['About', 'Careers', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Insurance'] },
];

export const loginTrust = [
  'Background-verified valets',
  'Live GPS tracking & OTP handover',
  'Every trip fully insured',
];

export const liveFeed = [
  'Rahul K. accepted a pickup in Koramangala — 12s ago',
  'Swift KA-01 parked safely at Forum Mall, Level 2',
  'Meera K. rated her valet 5★ after return',
  'Creta returned in 6 min at MG Road',
];

// --- vehicles -------------------------------------------------------------
export const vehicles = [
  { id: 'v1', name: 'Maruti Swift', plate: 'KA 01 AB 1234', type: 'Hatchback', rate: 40 },
  { id: 'v2', name: 'Hyundai Creta', plate: 'KA 05 M9 8821', type: 'SUV', rate: 55 },
  { id: 'v3', name: 'Honda City', plate: 'KA 03 JK 4420', type: 'Sedan', rate: 45 },
];

export const vehiclesFull = [
  { name: 'Maruti Swift', plate: 'KA 01 AB 1234', type: 'Hatchback', color: 'Pearl Red', trips: 42, primary: true },
  { name: 'Hyundai Creta', plate: 'KA 05 M9 8821', type: 'SUV', color: 'Titan Grey', trips: 18, primary: false },
  { name: 'Honda City', plate: 'KA 03 JK 4420', type: 'Sedan', color: 'Platinum White', trips: 27, primary: false },
];

export const recent = [
  { place: 'Forum Mall, Koramangala', date: 'Yesterday · 3h 20m', amount: '₹248', car: 'Swift' },
  { place: 'Manyata Tech Park', date: 'Mon · 8h 05m', amount: '₹512', car: 'Creta' },
  { place: 'Phoenix Marketcity', date: 'Last week · 2h 40m', amount: '₹196', car: 'City' },
];

// --- booking status flow (matches backend enum exactly) -------------------
export const statusSteps = [
  { k: 'REQUESTED', label: 'Request received', desc: 'Finding the nearest valet' },
  { k: 'VALET_ASSIGNED', label: 'Valet assigned', desc: 'Rahul K. accepted your request' },
  { k: 'VALET_ON_THE_WAY', label: 'Valet on the way', desc: 'Heading to your pickup point' },
  { k: 'PICKUP_VERIFIED', label: 'Pickup verified', desc: 'OTP confirmed at handover' },
  { k: 'VEHICLE_PICKED_UP', label: 'Vehicle picked up', desc: 'Inspection photos captured' },
  { k: 'PARKED', label: 'Parked safely', desc: 'At Forum Mall, Level 2' },
  { k: 'RETURN_REQUESTED', label: 'Return requested', desc: 'Bringing your car back' },
  { k: 'RETURNING_VEHICLE', label: 'Returning your car', desc: 'On the way to you' },
  { k: 'DELIVERED', label: 'Delivered', desc: 'Car handed back to you' },
];

export const statusMeta = {
  REQUESTED: { label: 'Requested', fg: '#f6c34b' },
  VALET_ASSIGNED: { label: 'Assigned', fg: '#8fb3ff' },
  VALET_ON_THE_WAY: { label: 'On the way', fg: '#4cc9e0' },
  PICKUP_VERIFIED: { label: 'Verified', fg: '#8fb3ff' },
  VEHICLE_PICKED_UP: { label: 'Picked up', fg: '#8fb3ff' },
  PARKED: { label: 'Parked', fg: '#14B8A6' },
  RETURN_REQUESTED: { label: 'Return req.', fg: '#d99cff' },
  RETURNING_VEHICLE: { label: 'Returning', fg: '#b79cff' },
  DELIVERED: { label: 'Delivered', fg: '#14B8A6' },
};

// --- customer dashboard ---------------------------------------------------
export const dashNavItems = [
  { key: 'home', label: 'Overview', path: 'M3 11l9-8 9 8M5 10v10h14V10' },
  { key: 'notifications', label: 'Notifications', path: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4' },
  { key: 'vehicles', label: 'Vehicles', path: 'M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z' },
  { key: 'history', label: 'Trips', path: 'M12 8v4l3 2M21 12a9 9 0 1 1-9-9' },
  { key: 'payments', label: 'Payments', path: 'M3 7h18v10H3zM3 11h18' },
  { key: 'support', label: 'Support', path: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z' },
  { key: 'profile', label: 'Profile', path: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.6-7 8-7s8 3 8 7' },
];

export const dashCopy = {
  home: { title: 'Overview', sub: 'Welcome back, Ananya' },
  notifications: { title: 'Notifications', sub: 'Stay on top of every update' },
  vehicles: { title: 'Vehicles', sub: 'Manage your saved cars' },
  history: { title: 'Trips', sub: 'Your past trips & receipts' },
  payments: { title: 'Payments', sub: 'Methods & transaction history' },
  support: { title: 'Support', sub: 'Tickets & help' },
  profile: { title: 'Profile', sub: 'Account & preferences' },
};

export const sparkTrips = [30, 45, 25, 60, 40, 70, 55, 80, 65, 95];
export const sparkSpend = [50, 35, 65, 45, 75, 55, 85, 60, 90, 70];

export const vehSplit = [
  { name: 'Swift', pct: 48, color: '#14B8A6' },
  { name: 'City', pct: 31, color: '#2DD4BF' },
  { name: 'Creta', pct: 21, color: '#7fe9dd' },
];

export const weekBars = [
  { label: 'W1', h: 38, v: '₹520' },
  { label: 'W2', h: 55, v: '₹760' },
  { label: 'W3', h: 42, v: '₹580' },
  { label: 'W4', h: 70, v: '₹960' },
  { label: 'W5', h: 48, v: '₹660' },
  { label: 'W6', h: 90, v: '₹1,240', top: true },
  { label: 'W7', h: 62, v: '₹850' },
  { label: 'W8', h: 76, v: '₹1,040' },
];

export const parkZones = [
  { name: 'Koramangala', pct: 46 },
  { name: 'Manyata Tech Park', pct: 28 },
  { name: 'Phoenix Marketcity', pct: 16 },
  { name: 'Everywhere else', pct: 10 },
];

export const savedAddresses = [
  { label: 'Home', addr: 'Prestige Shantiniketan, Whitefield' },
  { label: 'Work', addr: 'Manyata Tech Park, Nagawara' },
  { label: 'Gym', addr: 'Cult.fit, Koramangala 5th Block' },
];

export const trips = [
  { id: 'PS-7737', place: 'Forum Mall, Koramangala', date: '30 Jun 2026 · 3h 20m', car: 'Swift', amount: '₹248', valet: 'Rahul K.', rating: 5 },
  { id: 'PS-7712', place: 'Manyata Tech Park', date: '28 Jun 2026 · 8h 05m', car: 'Creta', amount: '₹512', valet: 'Imran S.', rating: 5 },
  { id: 'PS-7690', place: 'Phoenix Marketcity', date: '24 Jun 2026 · 2h 40m', car: 'City', amount: '₹196', valet: 'Suresh P.', rating: 4 },
  { id: 'PS-7654', place: 'UB City Mall', date: '19 Jun 2026 · 4h 10m', car: 'Swift', amount: '₹330', valet: 'Rahul K.', rating: 5 },
  { id: 'PS-7601', place: 'Manipal Hospital, HAL', date: '12 Jun 2026 · 1h 30m', car: 'City', amount: '₹165', valet: 'Arjun D.', rating: 5 },
];

export const payMethods = [
  { kind: 'UPI', label: 'ananya@okhdfcbank', sub: 'Default · via Razorpay', primary: true },
  { kind: 'VISA', label: '•••• •••• •••• 4291', sub: 'Expires 08/28', primary: false },
  { kind: 'WALLET', label: 'ParkSaathi Wallet', sub: 'Balance ₹350', primary: false },
];

export const txns = [
  { desc: 'Trip PS-7737 · Forum Mall', date: '30 Jun', amount: '−₹248', method: 'UPI' },
  { desc: 'Wallet top-up', date: '29 Jun', amount: '+₹500', method: 'VISA' },
  { desc: 'Trip PS-7712 · Manyata', date: '28 Jun', amount: '−₹512', method: 'UPI' },
  { desc: 'Refund · PS-7688 cancelled', date: '25 Jun', amount: '+₹99', method: 'Wallet' },
  { desc: 'Trip PS-7690 · Phoenix', date: '24 Jun', amount: '−₹196', method: 'UPI' },
];

export const tickets = [
  { id: 'TK-2041', subject: 'Receipt not received for PS-7712', status: 'OPEN', date: '2h ago', msg: 'Hi, I completed a trip but the receipt email never arrived. Can you resend it?' },
  { id: 'TK-1998', subject: 'Valet arrived 10 min late', status: 'RESOLVED', date: '3 days ago', msg: 'Thanks for the quick resolution and the ₹50 credit.' },
  { id: 'TK-1952', subject: 'Update GST details on invoice', status: 'RESOLVED', date: '1 week ago', msg: 'GST number added to your business profile as requested.' },
];

export const supportLinks = [
  'How pricing works',
  'Report a lost item',
  'Damage & insurance claims',
  'Cancel a booking',
];

export const notifications = [
  { group: 'Today', type: 'booking', title: 'Valet is on the way', desc: 'Rahul K. accepted your request for Forum Mall, Koramangala.', time: '2 min ago', unread: true },
  { group: 'Today', type: 'payment', title: 'Payment successful', desc: '₹248 charged for trip PS-7741 via UPI.', time: '18 min ago', unread: true },
  { group: 'Today', type: 'promo', title: 'FIRST50 expires tonight', desc: 'Use your ₹50 first-trip discount before midnight.', time: '3h ago', unread: false },
  { group: 'Yesterday', type: 'booking', title: 'Trip completed', desc: 'Your Creta was returned safely at Manyata Tech Park.', time: 'Yesterday · 6:40 PM', unread: false },
  { group: 'Yesterday', type: 'system', title: 'New: live video verification', desc: 'You can now video-verify your valet at pickup for extra peace of mind.', time: 'Yesterday · 11:00 AM', unread: false },
  { group: 'Earlier this week', type: 'promo', title: 'Refer a friend, get ₹100', desc: 'Share your code ANANYA100 — you both get credit.', time: '3 days ago', unread: false },
  { group: 'Earlier this week', type: 'payment', title: 'June invoice ready', desc: 'Your GST invoice for June has been generated.', time: '5 days ago', unread: false },
];

export const notifMeta = {
  booking: { color: '#14B8A6', bg: '#0f2b22', path: 'M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14v5H5v-5Z' },
  payment: { color: '#8fb3ff', bg: '#12203e', path: 'M3 7h18v10H3zM3 11h18' },
  promo: { color: '#f6c34b', bg: '#2e2712', path: 'M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.17L4 3a1 1 0 0 0-1 1l.17 5.59a2 2 0 0 0 .66 1.41l9.58 9.58a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.82ZM7 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z' },
  system: { color: '#b79cff', bg: '#241a3d', path: 'M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z' },
};

export const notifFilters = [
  { key: 'all', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'booking', label: 'Bookings' },
  { key: 'payment', label: 'Payments' },
  { key: 'promo', label: 'Promos' },
];

export const profilePrefs = [
  { label: 'Push notifications', on: true },
  { label: 'SMS trip updates', on: true },
  { label: 'Promotional offers', on: false },
];

// --- mobile bottom nav ----------------------------------------------------
export const bottomNav = [
  { key: 'home', label: 'Home', path: 'M3 11l9-8 9 8M5 10v10h14V10' },
  { key: 'book', label: 'Book', path: 'M12 5v14M5 12h14' },
  { key: 'tracking', label: 'Track', path: 'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z' },
  { key: 'history', label: 'History', path: 'M12 8v4l3 2M21 12a9 9 0 1 1-9-9' },
];

// --- admin ----------------------------------------------------------------
export const kpis = [
  { label: 'Active bookings', value: '38', delta: '+6 vs 1h ago' },
  { label: 'Valets online', value: '24', delta: '5 idle' },
  { label: 'Revenue today', value: '₹84,200', delta: '+18%' },
  { label: 'Avg. match time', value: '92s', delta: '−11s' },
];

export const adminBookings = [
  { id: 'PS-7741', cust: 'Ananya S.', car: 'Swift · KA01AB1234', valet: 'Rahul K.', status: 'VALET_ON_THE_WAY', zone: 'Koramangala', amt: '₹248', created: '2 min ago' },
  { id: 'PS-7740', cust: 'Rohan V.', car: 'Creta · KA05M98821', valet: 'Imran S.', status: 'PARKED', zone: 'Indiranagar', amt: '₹512', created: '24 min ago' },
  { id: 'PS-7739', cust: 'Meera K.', car: 'City · KA03JK4420', valet: '—', status: 'REQUESTED', zone: 'MG Road', amt: '₹196', created: '1 min ago' },
  { id: 'PS-7738', cust: 'Vikram T.', car: 'Verna · KA02CD9090', valet: 'Suresh P.', status: 'RETURNING_VEHICLE', zone: 'HSR Layout', amt: '₹330', created: '38 min ago' },
  { id: 'PS-7737', cust: 'Priya M.', car: 'Baleno · KA04EF1122', valet: 'Rahul K.', status: 'DELIVERED', zone: 'Whitefield', amt: '₹420', created: '1h 10m ago' },
  { id: 'PS-7736', cust: 'Arjun D.', car: 'Audi A4 · KA01ZZ7', valet: 'Imran S.', status: 'DELIVERED', zone: 'UB City', amt: '₹680', created: '2h ago' },
];

export const zones = [
  { name: 'Koramangala', rate: '₹40/hr', surge: '1.2×', active: 412 },
  { name: 'Indiranagar', rate: '₹45/hr', surge: '1.0×', active: 318 },
  { name: 'MG Road', rate: '₹55/hr', surge: '1.4×', active: 280 },
  { name: 'HSR Layout', rate: '₹40/hr', surge: '1.1×', active: 196 },
];

// Deterministic slot grid so the layout never reshuffles between renders.
const SLOT_PATTERN = 'FFOFRFOOFFRFOFFOFRFFOOFFRFOFFFROFFOFRFFOO';
export const slots = Array.from({ length: 40 }, (_, i) => {
  const c = SLOT_PATTERN[i] || 'F';
  return {
    id: 'L2-' + String(i + 1).padStart(2, '0'),
    status: c === 'O' ? 'OCCUPIED' : c === 'R' ? 'RESERVED' : 'FREE',
  };
});

export const slotStyles = {
  FREE: 'bg-[#0f2b22] border-teal text-teal4',
  RESERVED: 'bg-[#2e2712] border-[#a88326] text-amber',
  OCCUPIED: 'bg-[#2c1616] border-[#7a2e2e] text-[#ee8888]',
};

export const adminTabs = ['overview', 'bookings', 'facilities', 'pricing'];
