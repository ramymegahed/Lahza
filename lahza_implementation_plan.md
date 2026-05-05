# 🎁 Lahza — Full-Stack Implementation Plan

> **Product Essence:** A lightweight, guided, interactive emotional story that a sender creates and a recipient opens — like a digital gift wrapped in 6 cinematic steps.

---

## Table of Contents

1. [Product Architecture Overview](#1-product-architecture-overview)
2. [Tech Stack Decisions](#2-tech-stack-decisions)
3. [User Roles & Core Flows](#3-user-roles--core-flows)
4. [Frontend Architecture](#4-frontend-architecture)
5. [Backend API Design](#5-backend-api-design)
6. [Database Schema](#6-database-schema)
7. [Media & Storage Strategy](#7-media--storage-strategy)
8. [Payment & Paywall Strategy](#8-payment--paywall-strategy)
9. [Deployment Strategy](#9-deployment-strategy)
10. [Sprint Roadmap](#10-sprint-roadmap)

---

## 1. Product Architecture Overview

Lahza has **two distinct products** that share a backend:

| Surface | Who uses it | What it does |
|---|---|---|
| **Creator Studio** | The sender (gift giver) | Configures name, photos, message, and purchases the gift |
| **Gift Experience** | The recipient | Opens and walks through the 6-step guided journey |

```mermaid
graph TD
    A[Creator Studio\nWeb App] -->|POST /gifts| B[Lahza API]
    B --> C[(Supabase DB)]
    B --> D[(Supabase Storage)]
    E[Gift Experience\nPublic URL] -->|GET /gifts/:slug| B
    B --> F[Stripe / Payment Gateway]
```

Each created gift gets a **unique shareable slug URL** (e.g., `lahza.io/g/marioom-2026`). The recipient opens this link — no login required.

---

## 2. Tech Stack Decisions

### Frontend
| Concern | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | SSR for gift pages (fast first load for recipient), RSC for creator studio |
| Styling | **Vanilla CSS + CSS Custom Properties** | Maximum animation control, no Tailwind overhead |
| Animation | **GSAP (GreenSock)** | Industry standard for sequential, timeline-based reveals |
| State | **Zustand** | Minimal, no boilerplate — perfect for the multi-step creator form |
| Font | **Google Fonts: Cormorant Garamond + Inter** | Cormorant = emotional elegance; Inter = UI clarity |

### Backend
| Concern | Choice | Rationale |
|---|---|---|
| Runtime | **Node.js + Express** (or Next.js API Routes) | Lightweight, same language as frontend |
| Database | **Supabase (PostgreSQL)** | Managed Postgres + auth + storage in one |
| Auth | **Supabase Auth** | Email/Google OAuth for creators; no auth for recipients |
| File Storage | **Supabase Storage** | Direct from browser uploads, CDN-served |
| Payments | **Stripe** | Checkout Sessions for one-time payments |
| Slug Generation | **nanoid** | Collision-resistant short IDs |

### Deployment
| Concern | Choice |
|---|---|
| Frontend + API Routes | **Vercel** |
| Database + Storage | **Supabase (hosted)** |

---

## 3. User Roles & Core Flows

### 3.1 Sender Flow (Creator Studio)

```
Sign Up / Log In
    ↓
Dashboard → "Create New Gift"
    ↓
Step 1: Enter recipient's name
    ↓
Step 2: Upload photos (up to 6)
    ↓
Step 3: Write the message
    ↓
Step 4: Preview the experience
    ↓
Step 5: Pay (Stripe Checkout)
    ↓
Step 6: Gift is published → Copy & share the link
```

### 3.2 Recipient Flow (Gift Experience)

```
Open link: lahza.io/g/:slug
    ↓
Screen 1 — Entry: "Something was made for you ✦" → [Open it]
    ↓
Screen 2 — Name: Recipient's name fades in → [Continue]
    ↓
Screen 3 — Photos: Grid fades in → [See more / Scroll]
    ↓
Screen 4 — Interaction: Tap flower/icon → message animates in
    ↓
Screen 5 — Message: Line-by-line reveal on a clean card
    ↓
Screen 6 — Closing: Sender's name + emotional closing line
```

---

## 4. Frontend Architecture

### 4.1 Directory Structure

```
/lahza_app
├── app/
│   ├── (studio)/                  # Creator Studio (auth-gated)
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   └── create/
│   │       ├── page.tsx           # Multi-step form shell
│   │       └── steps/
│   │           ├── StepName.tsx
│   │           ├── StepPhotos.tsx
│   │           ├── StepMessage.tsx
│   │           └── StepPreview.tsx
│   ├── g/
│   │   └── [slug]/
│   │       └── page.tsx           # Gift Experience (public, SSR)
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── gift/                      # All 6 gift experience screens
│   │   ├── EntryScreen.tsx
│   │   ├── NameScreen.tsx
│   │   ├── PhotosScreen.tsx
│   │   ├── InteractionScreen.tsx
│   │   ├── MessageScreen.tsx
│   │   └── ClosingScreen.tsx
│   ├── studio/                    # Creator studio components
│   │   ├── StepIndicator.tsx
│   │   ├── PhotoUploader.tsx
│   │   └── MessageEditor.tsx
│   └── ui/
│       ├── Button.tsx
│       └── GiftCard.tsx
├── lib/
│   ├── supabase.ts                # Supabase client
│   ├── stripe.ts                  # Stripe helpers
│   └── animations.ts             # GSAP timeline presets
├── store/
│   └── useGiftStore.ts            # Zustand store for creator form
└── styles/
    ├── tokens.css                 # Design tokens
    ├── gift.css                   # Gift experience styles
    └── studio.css                 # Creator studio styles
```

### 4.2 Gift Experience — Component & Animation Spec

Each screen is a **full-viewport section** that replaces the previous one (no scroll, step transitions).

| Screen | Key Animation | Trigger |
|---|---|---|
| **EntryScreen** | Fade in text + pulse on button | Page load |
| **NameScreen** | Name slides up + letter-spacing expands | "Open it" click |
| **PhotosScreen** | Staggered fade-in grid (GSAP `stagger`) | "Continue" click |
| **InteractionScreen** | Icon pulses + ripple on tap | "See more" click |
| **MessageScreen** | Lines reveal one by one (GSAP timeline) | Icon tap |
| **ClosingScreen** | Soft fade + sender name scales in | Message complete |

**CSS Design Tokens (tokens.css):**
```css
:root {
  --color-bg:        #0c0c0f;
  --color-surface:   #16161a;
  --color-accent:    #c9a96e;       /* warm gold */
  --color-accent-2:  #e8d5b0;       /* light cream */
  --color-text:      #f0ece6;
  --color-text-muted:#8a8480;

  --font-display:    'Cormorant Garamond', serif;
  --font-ui:         'Inter', sans-serif;

  --radius-card:     1.25rem;
  --transition-slow: 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-fast: 0.3s ease;
}
```

### 4.3 Creator Studio — Multi-Step Form

Managed by **Zustand** (`useGiftStore`):

```ts
interface GiftDraft {
  recipientName: string;
  senderName: string;
  photos: File[];           // Max 6
  message: string;
  closingLine: string;
  slug?: string;            // Assigned after payment
  status: 'draft' | 'paid' | 'published';
}
```

Step validation is local — only submits to API on the final **Pay** step.

---

## 5. Backend API Design

### Base URL: `/api/v1`

All authenticated endpoints require a `Bearer` token (Supabase JWT).

### 5.1 Gift Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/gifts` | ✅ Creator | Create a new gift draft |
| `GET` | `/gifts` | ✅ Creator | List creator's gifts |
| `GET` | `/gifts/:id` | ✅ Creator | Get gift (with edit access) |
| `PATCH` | `/gifts/:id` | ✅ Creator | Update gift draft |
| `DELETE` | `/gifts/:id` | ✅ Creator | Delete unpublished gift |
| `GET` | `/g/:slug` | ❌ Public | Fetch published gift (for recipient) |

### 5.2 Media Upload

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/gifts/:id/photos` | ✅ Creator | Get Supabase signed upload URL |
| `DELETE` | `/gifts/:id/photos/:photoId` | ✅ Creator | Remove a photo |

> Photos are uploaded **directly from the browser to Supabase Storage** using a signed URL returned by this endpoint. The API never handles binary data.

### 5.3 Payment

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/gifts/:id/checkout` | ✅ Creator | Create Stripe Checkout Session |
| `POST` | `/webhooks/stripe` | ❌ Stripe | Handle `checkout.session.completed` |

**Payment flow:**
1. Creator clicks "Pay & Publish"
2. Frontend calls `POST /gifts/:id/checkout`
3. API creates a Stripe Checkout Session and returns `{url}`
4. Frontend redirects to Stripe Checkout
5. On success, Stripe calls our webhook
6. Webhook sets `gift.status = 'published'` and generates the slug
7. Creator lands on `/dashboard` → sees the shareable link

### 5.4 Auth

Handled entirely by **Supabase Auth SDK** on the frontend. The API validates JWTs using the Supabase service role key.

---

## 6. Database Schema

### `gifts` table

```sql
CREATE TABLE gifts (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID REFERENCES auth.users(id) NOT NULL,
  slug          TEXT UNIQUE,                        -- assigned after payment
  status        TEXT DEFAULT 'draft'                -- draft | paid | published
                CHECK (status IN ('draft','paid','published')),

  recipient_name TEXT NOT NULL,
  sender_name    TEXT NOT NULL,
  message        TEXT,
  closing_line   TEXT,

  stripe_session_id TEXT,
  stripe_payment_intent TEXT,

  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  published_at  TIMESTAMPTZ
);
```

### `gift_photos` table

```sql
CREATE TABLE gift_photos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gift_id     UUID REFERENCES gifts(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,                       -- Supabase storage path
  cdn_url      TEXT NOT NULL,                       -- Public CDN URL
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security (RLS)

```sql
-- Gifts: creator can only see/edit their own
ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "creator_own_gifts" ON gifts
  USING (creator_id = auth.uid());

-- Public read for published gifts (accessed by slug via service role)
-- No RLS needed on public endpoint — validated in API layer
```

---

## 7. Media & Storage Strategy

### Supabase Storage Buckets

| Bucket | Access | Path Pattern |
|---|---|---|
| `gift-photos` | Private (signed URLs) | `{creator_id}/{gift_id}/{photo_id}.webp` |

### Upload Flow
```
1. Creator selects photo in browser
2. Frontend calls POST /gifts/:id/photos → receives signed upload URL
3. Frontend PUT image directly to Supabase Storage (no API server involved)
4. Frontend calls PATCH /gifts/:id/photos/:photoId with {storage_path, cdn_url}
5. API saves metadata to gift_photos table
```

### Image Optimization
- Convert to **WebP** client-side before upload using the Canvas API
- Max resolution: **1200×1200px**
- Max file size: **800KB per photo**, **6 photos per gift**

---

## 8. Payment & Paywall Strategy

### Pricing Model (v1)
| Plan | Price | What's included |
|---|---|---|
| **One Gift** | $4.99 | 1 published gift link, permanent |
| **3 Gifts** | $11.99 | 3 gift credits |

### Stripe Integration
- **Checkout Sessions** (hosted page) — simplest, handles SCA/3DS automatically
- **Webhooks** — `checkout.session.completed` triggers gift publication
- **Idempotency** — store `stripe_session_id` to prevent double-publishing

### Try Before You Buy
- The creator can **Preview** the experience without paying
- Preview is ephemeral (stored in Zustand, never persisted to DB as `published`)
- After preview, the CTA is "Love it? Publish & Share — $4.99"

---

## 9. Deployment Strategy

```
Vercel (Frontend + API Routes)
├── /app               → Next.js SSR
├── /api/v1/...        → Next.js Route Handlers (API)
└── /webhooks/stripe   → Stripe webhook handler

Supabase (Cloud)
├── PostgreSQL DB      → gifts, gift_photos tables
├── Auth               → Email + Google OAuth
└── Storage            → gift-photos bucket
```

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# App
NEXT_PUBLIC_APP_URL=https://lahza.io
```

---

## 10. Sprint Roadmap

### Phase 1 — Gift Experience (The Product Core) `~3 days`

> Build the recipient experience first. This is the emotional heart of the product.

- [ ] Project scaffolding (Next.js, fonts, CSS tokens)
- [ ] `EntryScreen` component + entrance animation
- [ ] `NameScreen` component + name reveal animation
- [ ] `PhotosScreen` component + staggered photo grid
- [ ] `InteractionScreen` — tappable icon with ripple
- [ ] `MessageScreen` — line-by-line text reveal
- [ ] `ClosingScreen` — fade + sender name
- [ ] Screen transition orchestrator (step state machine)
- [ ] Static demo at `/demo` with hardcoded data

**Exit Criteria:** A non-technical person can open `/demo` and feel emotionally moved.

---

### Phase 2 — Creator Studio (Form + Preview) `~3 days`

- [ ] Supabase project setup + schema migration
- [ ] Supabase Auth (email + Google)
- [ ] Dashboard page (list gifts, "Create New" button)
- [ ] Multi-step form: Name → Photos → Message → Preview
- [ ] Zustand store (`useGiftStore`)
- [ ] Photo uploader component (with Supabase signed URL flow)
- [ ] Live preview (renders gift experience with draft data)
- [ ] Draft auto-save to Supabase (debounced)

**Exit Criteria:** A creator can fill in all details, upload photos, and preview the experience.

---

### Phase 3 — Payments & Publishing `~2 days`

- [ ] Stripe account + product setup
- [ ] `POST /api/v1/gifts/:id/checkout` route
- [ ] Stripe Checkout redirect flow
- [ ] Stripe webhook handler (`/api/webhooks/stripe`)
- [ ] Gift publication logic (set slug + status = published)
- [ ] Success page with shareable link
- [ ] Public gift page `app/g/[slug]/page.tsx` (SSR, fetches gift data)
- [ ] "Gift not found" / "Not yet published" guard pages

**Exit Criteria:** End-to-end happy path works: create → pay → share link → recipient opens experience.

---

### Phase 4 — Polish & Launch Readiness `~2 days`

- [ ] Mobile-first responsive pass
- [ ] Touch/tap optimization (gift experience)
- [ ] Haptic feedback on mobile (Web Vibration API on interaction step)
- [ ] OG meta tags for each gift page (WhatsApp/iMessage rich previews)
- [ ] Error states (upload fail, payment fail, gift expired)
- [ ] Rate limiting on API routes
- [ ] Analytics (Vercel Analytics or Plausible)
- [ ] Custom domain configuration

**Exit Criteria:** Product is production-ready and shippable.

---

## Key Design Decisions & Rationale

| Decision | Why |
|---|---|
| **Next.js over pure React** | Gift pages need SSR for fast first-load and proper OG tags — critical for sharing on WhatsApp/iMessage |
| **No scroll on gift experience** | Step transitions (not scroll) keep the pacing intentional and prevent recipients from "skipping ahead" |
| **GSAP over Framer Motion** | GSAP timelines give precise control over sequential reveals — essential for the emotional pacing |
| **Supabase over Firebase** | Relational data (gifts + photos), row-level security, and built-in storage in one managed service |
| **One-time payment over subscription** | Gift senders are not recurring users — friction-free one-time checkout converts better |
| **Client-side image compression** | Avoids large API payloads and keeps server costs near zero |

---

> **Total estimated build time:** ~10 days for a solo full-stack developer.
> **Recommended start:** Phase 1 — build the experience first, sell the vision second.
