# Next-Gen Learning Dashboard

A high-fidelity, highly animated education platform prototype built with Next.js App Router, Framer Motion, and Supabase.

## 🚀 Features

- **Server-Side Data Fetching:** Utilizes Next.js Server Components (RSC) and `@supabase/ssr` for secure, zero-layout-shift data retrieval.
- **Hardware-Accelerated Animations:** Exclusively uses `transform` and `opacity` via Framer Motion for buttery-smooth performance.
- **Spring Physics:** Custom spring configurations (`stiffness: 300, damping: 20`) for a natural, premium feel.
- **Accessibility First:** Integrates `useReducedMotion`, semantic HTML (`<article>`, `<nav>`), and ARIA live regions for loading/error states.
- **Bento Grid Architecture:** Fully responsive CSS Grid layout that degrades gracefully from desktop to mobile.

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React

## 📦 Local Setup

1. Clone the repository.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and add your Supabase credentials.
4. Execute `supabase/schema.sql` and `supabase/seed.sql` in your Supabase SQL editor.
5. Run the development server: `npm run dev`

## 🏗 Architectural Decisions

- **Client/Server Split:** The root layout, dashboard page, and skeleton loaders are rendered on the server. Interactivity (hover states, progress bar fills, mobile navigation) is delegated to client-side leaf components.
- **Zero Layout Shift:** To prevent browser repaints, hover gradients and mesh backgrounds are absolutely positioned. Stagger animations are hardware-accelerated.
- **Suspense Boundaries:** The `loading.tsx` file provides an immediate, accessible skeleton state while Supabase fetches the course data securely on the server.