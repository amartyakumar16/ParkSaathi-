# ParkSaathi Frontend

ParkSaathi is an on-demand valet parking platform designed to make parking at
busy malls, offices, hospitals, and restaurants faster and easier. A customer
can request a valet, hand over a vehicle securely with OTP verification, track
its status, and request its return from one connected experience.

This repository contains an interactive frontend prototype for the complete
ParkSaathi product ecosystem. It brings the public website, authentication,
customer dashboard, mobile experience, operations console, and valet workflow
into a single React application. The project currently uses realistic mock data
and is ready to be connected to backend APIs, live tracking, maps, and payments.

> **Project status:** Frontend prototype. The screens and interactions are
> implemented, but authentication, persistence, maps, payments, notifications,
> and real-time tracking are simulated.

## Contents

- [Product surfaces](#product-surfaces)
- [Key features](#key-features)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Architecture notes](#architecture-notes)
- [Connecting a backend](#connecting-a-backend)
- [Accessibility and responsive design](#accessibility-and-responsive-design)

## Product surfaces

The prototype includes six connected surfaces. Use the switcher at the top of
the application to move between them.

| Surface | Purpose |
| --- | --- |
| **Website** | Public marketing site with the service flow, pricing, testimonials, safety information, and FAQs |
| **Login** | Login and sign-up experience using phone, email, and OTP-style verification flows |
| **Dashboard** | Customer portal for bookings, notifications, vehicles, trip history, payments, support, and profile settings |
| **Mobile** | Phone-sized customer journey covering booking, fare estimation, confirmation, live tracking, and history |
| **Admin** | Operations console with KPIs, bookings, live activity, parking-slot management, and zone pricing |
| **Valet** | Companion workflow for accepting tasks, verifying handover, recording vehicle inspection, and confirming parking |

## Key features

- End-to-end valet booking and vehicle-return journey
- OTP-based pickup and handover verification
- Live booking status and valet-tracking interfaces
- Saved vehicles, addresses, payment methods, and trip history
- Admin booking management and parking-slot visibility
- Zone-based hourly pricing and surge indicators
- Vehicle inspection and parking confirmation workflow
- Responsive layouts for desktop, tablet, and mobile screens
- Motion that respects the user's reduced-motion preference
- Centralized mock data shaped for future API integration

## Technology stack

| Technology | Usage |
| --- | --- |
| [React 18](https://react.dev/) | Component-based user interface |
| [Vite 5](https://vitejs.dev/) | Development server and production build |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styling and shared design tokens |
| [Framer Motion](https://www.framer.com/motion/) | Transitions, reveals, and ambient animation |
| [React Router](https://reactrouter.com/) | Routing foundation for future standalone surfaces |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

1. Clone or download the project.
2. Open a terminal in the directory that contains `package.json`.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) if it does not open
   automatically.

The Vite configuration starts the app on port `5173` and attempts to open it in
the default browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the local Vite development server |
| `npm run build` | Create an optimized production bundle in `dist/` |
| `npm run preview` | Preview the production bundle locally |

To verify a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
parksaathi-frontend/
|-- index.html
|-- package.json
|-- vite.config.js
|-- tailwind.config.js
|-- postcss.config.js
`-- src/
    |-- main.jsx                 # React entry point and router provider
    |-- App.jsx                  # Prototype shell and surface switcher
    |-- index.css                # Global styles and reusable CSS components
    |-- components/
    |   `-- ui.jsx               # Shared UI components and motion helpers
    |-- data/
    |   `-- mock.js              # Centralized prototype data
    `-- surfaces/
        |-- website/Website.jsx  # Public marketing experience
        |-- auth/Auth.jsx        # Login and sign-up flows
        |-- dashboard/Dashboard.jsx
        |-- mobile/MobileApp.jsx
        |-- admin/Admin.jsx
        `-- valet/Valet.jsx
```

## Architecture notes

### Shared prototype shell

`src/App.jsx` keeps every product surface in one build and provides the top
switcher used for demonstrations. In a production application, these surfaces
could be separated into route groups or independently deployed clients.

### Mock data

`src/data/mock.js` is the single source for vehicles, trips, notifications,
pricing, parking slots, dashboard metrics, and booking statuses. The mock
booking flow follows status values such as:

```text
REQUESTED -> VALET_ASSIGNED -> VALET_ON_THE_WAY -> PICKUP_VERIFIED
-> VEHICLE_PICKED_UP -> PARKED -> RETURN_REQUESTED
-> RETURNING_VEHICLE -> DELIVERED
```

Parking slots use the `FREE`, `RESERVED`, and `OCCUPIED` states. Keeping these
data shapes centralized makes it easier to replace the prototype data with API
responses without rewriting the presentation components.

### Design system

The visual system is defined primarily in `tailwind.config.js` and
`src/index.css`. It uses a dark interface, teal as the main brand accent,
hairline borders, square panels, and a consistent parking-bay-inspired grid.
Shared components in `src/components/ui.jsx` keep buttons, icons, indicators,
meters, transitions, and common panels consistent across all surfaces.

## Connecting a backend

The following integrations are the main steps required to turn the prototype
into a production-connected application:

1. Add an API client with a base URL, authentication headers, normalized errors,
   timeouts, and retry behavior.
2. Replace imports from `src/data/mock.js` with API queries and mutations.
3. Connect the login screens to phone/email authentication and OTP verification.
4. Subscribe booking and tracking screens to WebSocket or server-sent status
   updates.
5. Replace the map placeholders with a map provider and real coordinates.
6. Connect payment screens to the selected payment gateway.
7. Persist vehicles, addresses, preferences, support tickets, and trip history.
8. Add loading, empty, offline, and API-error states around live data.

Environment-specific values should be stored in a local `.env` file using
Vite's `VITE_` prefix, for example:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_MAPS_API_KEY=replace_with_your_key
```

Do not commit real secrets or production credentials to source control.

## Accessibility and responsive design

The prototype provides visible keyboard focus, semantic buttons, labels for
icon-only actions, expanded-state information for FAQs, switch semantics for
preferences, responsive layouts, and support for
`prefers-reduced-motion: reduce`.

Before production release, complete keyboard-only, screen-reader, color
contrast, zoom, and touch-target testing across every workflow.

## Docker

The production image builds the bundle with Node and serves the result from
nginx, so the runtime image carries no toolchain — only the static output.

```bash
docker compose up -d --build web   # http://localhost:8080
docker compose down                # stop and remove
```

To run the Vite dev server with hot reload in a container instead, use the
opt-in `dev` profile. It bind-mounts the source tree and keeps the image's
`node_modules`:

```bash
docker compose --profile dev up --build dev   # http://localhost:5173
```

Without Compose:

```bash
docker build -t parksaathi-frontend:latest .
docker run -d -p 8080:80 --name parksaathi-web parksaathi-frontend:latest
```

Because the app uses `BrowserRouter`, `nginx.conf` falls back to `index.html`
for unknown paths so deep links resolve. Fingerprinted files under `/assets`
are cached for a year; `index.html` is never cached.
