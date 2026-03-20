# E-commerce Frontend

Web client for the e-commerce platform: product discovery, cart, checkout flows, and account-related UI will live here. It consumes the project’s backend API (configure the base URL when the API layer is wired in).

## Stack

- **React 19** with **TypeScript**
- **Vite 7** for dev server and production builds
- **React Router** for client-side routing
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **shadcn/ui**-style components (Radix UI, `class-variance-authority`, `tailwind-merge`)
- **Geist** variable font

## Prerequisites

- **Node.js** (LTS recommended)
- **npm** (or your preferred package manager)

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed in the terminal (default Vite port is **5173**).

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with HMR        |
| `npm run build`   | Typecheck and build for production   |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Run ESLint                           |
| `npm run format`  | Format `*.ts` / `*.tsx` with Prettier |
| `npm run typecheck` | Run TypeScript without emitting    |

## Project layout

```
src/
  App.tsx              # Route definitions
  main.tsx             # App bootstrap (providers, router)
  index.css            # Global styles & Tailwind entry
  pages/               # Route-level screens
  components/          # Shared UI (layout, logo, theme, etc.)
  components/ui/       # Primitives (e.g. shadcn-style button)
  lib/                 # Utilities (`cn`, helpers)
```

Static assets served from the site root (e.g. logos) go in **`public/`**.

Path alias **`@/`** maps to **`src/`** (see `vite.config.ts`).

## Production build

```bash
npm run build
```

Output is written to **`dist/`**. Deploy that folder to your static host or reverse-proxy it behind your API gateway.

---

Part of the monorepo e-commerce project; pair this app with the backend service for full functionality.
