# Pailay

Pailay is a full-stack music rewards platform where listeners earn money for valid listens and artists fund song promotion budgets.

## Tech Stack
- **Frontend:** Next.js 14 + Tailwind CSS
- **Backend:** Next.js API routes + Supabase Auth/Postgres
- **Storage:** Supabase Storage or Cloudinary
- **Payments:** Paystack (Nigeria) + optional Stripe

## User Roles
1. Listener
2. Artist
3. Admin

## Core Business Logic
- Artist sets a budget per song.
- Platform takes **25% fee**.
- Remaining 75% is distributed to listeners for valid listens.
- Valid listen requires at least **30 seconds** play time.
- Anti-fraud blocks repeated listener/song listens in 24 hours and records IP + device fingerprint.

## Folder Structure
```text
app/
  api/
    admin/fraud-signals/route.ts
    auth/google/route.ts
    listen/route.ts
    songs/route.ts
    withdrawals/route.ts
  auth/page.tsx
  dashboard/
    admin/page.tsx
    artist/page.tsx
    listener/page.tsx
  upload/page.tsx
  wallet/page.tsx
  layout.tsx
  page.tsx
components/
  logo.tsx
  music-player.tsx
  navbar.tsx
lib/
  mock-data.ts
  supabase.ts
supabase/
  schema.sql
```

## App Routes
- `/` Landing page
- `/auth` Email + Google auth with role selection
- `/dashboard/listener` Listener dashboard + player + earnings
- `/dashboard/artist` Artist analytics dashboard
- `/dashboard/admin` Admin controls and fraud monitoring
- `/upload` Artist song upload flow
- `/wallet` Listener wallet + withdrawal request

## API Endpoints
- `POST /api/auth/google` Start OAuth flow placeholder
- `POST /api/listen` Validate listen, anti-fraud checks, compute payout
- `POST /api/songs` Save song upload + fee/budget split
- `POST /api/withdrawals` Create withdrawal request
- `GET /api/admin/fraud-signals` Fetch fraud flags

## Database
Run `supabase/schema.sql` in Supabase SQL editor.

## Local Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Add env vars from `.env.example` to `.env.local`.
3. Start development server
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Supabase Integration Notes
- Use Supabase Auth for email/password + Google OAuth.
- Create profiles row after signup with selected role.
- Use service role for admin-only actions (fraud reviews, withdrawal approvals).

## Styling Direction
The UI mirrors the provided reference: mint/green base, pink accents, rounded cards, soft shadows, and bold SaaS typography inspired by Spotify + fintech aesthetics.
