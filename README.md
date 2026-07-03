# 夜 Yoru Japan — Premium Travel Booking Platform

A cinematic, full-stack Japan travel booking platform built with Next.js, Supabase, and Framer Motion.

---

Live Demo : https://yorujapan.vercel.app/

email : tester1@gmail.com

password : tester123

you cant create a new email because resend only allowed to 1 spesific email for tester ( free tier )

to see Admin panel go to https://yorujapan.vercel.app/admin and use

email : admin1@gmail.com

paassword : admin123

Note: this email only for demo only and for check the admin panel feature you cannot add, edit, delete etc



> **Portfolio showcase:** inventory, suppliers, prices, and departures are illustrative. Stripe runs in test mode and no real charge is made. Use `4242 4242 4242 4242`, any future expiry, and any CVC to test Checkout.

---

## ✨ Features

- **Cinematic UI** — Tokyo neon aesthetic, glassmorphism, smooth animations
- **Authentication** — Email/password via Supabase Auth with protected routes
- **Tour Booking** — Multi-step booking flow with traveler info & payment mock
- **User Dashboard** — Bookings history, favorites, profile management
- **Admin Dashboard** — Analytics, tour/destination/booking management
- **Search & Filter** — Real-time tour search by category and keyword
- **Responsive** — Mobile-first, dark mode by default

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── auth/
│   │   ├── login/                # Login page
│   │   ├── register/             # Register page
│   │   └── forgot-password/      # Password reset
│   ├── destinations/
│   │   ├── page.tsx              # All destinations
│   │   └── [slug]/page.tsx       # Destination detail
│   ├── tours/
│   │   ├── page.tsx              # All tours with filters
│   │   └── [id]/page.tsx         # Tour detail + booking sidebar
│   ├── booking/
│   │   ├── page.tsx              # Multi-step booking flow
│   │   ├── confirm/              # Booking confirmation
│   │   └── success/              # Success page
│   ├── dashboard/
│   │   ├── page.tsx              # User dashboard
│   │   ├── bookings/             # Booking history
│   │   ├── favorites/            # Saved tours
│   │   └── profile/              # Profile settings
│   └── admin/
│       ├── page.tsx              # Admin dashboard
│       ├── tours/                # Tour management
│       ├── destinations/         # Destination management
│       ├── bookings/             # Booking management
│       └── users/                # User management
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky glass navbar
│   │   └── Footer.tsx            # Footer with links
│   ├── home/
│   │   └── index.tsx             # All homepage sections
│   ├── shared/
│   │   └── index.tsx             # TourCard, Button, etc.
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser client
│   │   └── server.ts             # Server client
│   └── utils.ts                  # Utilities (cn, formatPrice, etc.)
├── hooks/
│   └── index.ts                  # Custom React hooks
├── store/
│   └── index.ts                  # Zustand stores
├── types/
│   └── index.ts                  # TypeScript interfaces
├── data/
│   └── index.ts                  # Dummy data (destinations, tours)
├── styles/
│   └── globals.css               # Global styles + design tokens
└── middleware.ts                 # Auth route protection
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd yoru-japan
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Copy `.env.local.example` → `.env.local` and fill in your keys
3. Run the schema in your Supabase SQL Editor:
   ```
   supabase-schema.sql
   ```

### 3. Start development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploying to Vercel

Set these environment variables for Production, Preview, and Development as appropriate:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` — use the final HTTPS production URL without a trailing slash
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_DEMO_MODE` — keep `true` for the public showcase using Stripe test mode
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

After the first Vercel deployment:

1. Add `https://your-domain.com/auth/callback` and `https://your-domain.com/**` to Supabase Authentication redirect URLs. Set the Supabase Site URL to the production domain.
2. Create a Stripe webhook for `https://your-domain.com/api/stripe/webhook`. Subscribe to `checkout.session.completed`, `checkout.session.expired`, and `charge.refunded`, then store its signing secret as `STRIPE_WEBHOOK_SECRET` in Vercel.
3. Use a verified Resend sender/domain for `RESEND_FROM_EMAIL`.
4. Redeploy after changing environment variables.
5. Run `npm run type-check`, `npm run lint`, and `npm run build` before release.

Never commit `.env` or real API keys. Rotate any credential that has previously appeared in a committed or shared file.

---

## 🎨 Design Tokens

| Token              | Value       | Usage                  |
|--------------------|-------------|------------------------|
| `yoru-black`       | `#050508`   | Page background        |
| `yoru-charcoal`    | `#0d0d14`   | Section backgrounds    |
| `yoru-card`        | `#111118`   | Card backgrounds       |
| `yoru-border`      | `#1e1e2e`   | Borders                |
| `yoru-blue`        | `#4fc3f7`   | Primary accent         |
| `yoru-purple`      | `#b388ff`   | Secondary accent       |
| `yoru-pink`        | `#f48fb1`   | Danger / tertiary      |

---

## 🗄️ Database Schema

Tables: `users`, `destinations`, `tours`, `bookings`, `reviews`, `favorites`

Auto-triggers:
- New user → creates profile in `public.users`
- Updates → sets `updated_at` timestamps

RLS policies included for all tables.

---

## 🔐 Auth Routes

| Route                | Protection        |
|----------------------|-------------------|
| `/dashboard/*`       | Must be logged in |
| `/booking/confirm`   | Must be logged in |
| `/admin/*`           | Must be `admin`   |
| `/auth/*`            | Redirects if logged in |

---

## 🛠️ Tech Stack

| Layer       | Technology                    |
|-------------|-------------------------------|
| Framework   | Next.js 14 (App Router)       |
| Language    | TypeScript                    |
| Styling     | Tailwind CSS                  |
| Components  | shadcn/ui + Radix UI          |
| Animation   | Framer Motion                 |
| Database    | Supabase (PostgreSQL)         |
| Auth        | Supabase Auth                 |
| State       | Zustand                       |
| Forms       | React Hook Form + Zod         |
| Toasts      | Sonner                        |
| Date utils  | date-fns                      |

---


## 🗾 License

Built for portfolio purposes. Not for commercial use without permission.

---

*日本の美しさを世界へ — "Bringing Japan's beauty to the world"*
