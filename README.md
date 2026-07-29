# Property Square Indore — Real Estate Marketplace

Property Square Indore is a production-ready, city-first real-estate discovery and property-listing marketplace focused on Indore while enabling owners, agents, and developers across India to publish properties.

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- **Node.js**: `v20.x` or `v22.x`
- **Docker Desktop**: (Required for running local Supabase containers)
- **Supabase CLI**: (`npx supabase`)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Supabase Stack
```bash
npx supabase start
```
*This starts local PostgreSQL, GoTrue Auth, PostgREST, and Inbucket email/SMS interceptor (`http://localhost:54324`).*

### 3. Apply Migrations & Seed Data
```bash
npx supabase db reset
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology |
|-------|-----------|
| **Core Framework** | Next.js 15.3 (App Router) + TypeScript |
| **Styling System** | Tailwind CSS v4 + `shadcn/ui` Design Tokens (Ivory, Emerald, Charcoal, Brass) |
| **Database & Auth** | Supabase PostgreSQL + Supabase Auth (`@supabase/ssr`) |
| **Storage** | Supabase Storage (Signed Media Uploads) |
| **Maps Adapter** | Custom Google Maps API Adapter (`lib/maps/adapter.ts`) with Fallback |
| **SEO** | Dynamic XML Sitemap (`/sitemap.xml`) & `robots.txt` |

---

## 📱 Application Routes

### Public Discovery
- `/` — Premium Landing Page (Hero Search, Featured Properties, Indore Localities)
- `/search` — Full Search Results with Purpose, Locality, Budget, and BHK Filters
- `/property/[slug]` — Listing Detail Page (Gallery, Specs, Masked Seller Contact, Lead Forms)

### Account & Owner Posting
- `/login` — Mobile OTP Login (`+91` input & 6-digit verification)
- `/account/dashboard` — User/Owner Dashboard (Listing overview, saved, leads)
- `/account/post-property` — 4-step Owner Listing Wizard with Live Completion Score %

### Admin Console
- `/admin/moderation` — Pending Submissions Queue (Approve & Publish, Request Changes, Reject)
- `/admin/locations` — Location Master Manager (Canonical Localities & Merge Alias Tool)

---

## 🔑 Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local` and configure your credentials:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_maps_key
```

---

## 🧪 Testing & Verification

```bash
# Type check TypeScript definitions
npx tsc --noEmit

# Run Linter
npm run lint

# Production Build
npm run build
```

---

## 📄 License
Privately owned by **Solvark / Property Square Indore**. All rights reserved.
