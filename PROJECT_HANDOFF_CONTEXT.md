# Lalani Computers — Complete Project Handoff Context

> **Who this file is for:** A developer or teammate taking over this project with **no prior conversation history**. Read this file together with [`SEO_AEO_GEO_CONTEXT.md`](./SEO_AEO_GEO_CONTEXT.md) — together, these two files contain the complete context from initial idea to the latest committed code (`HEAD` = `7952ef3`, Dec 2026).
>
> **Security note:** This file intentionally contains **NO real API keys, passwords, SMTP secrets, or database connection strings**. Ask the project owner for `.env.local` values and Vercel Environment Variables out-of-band.

---

## 1. Executive Snapshot

| Item | Details |
| :--- | :--- |
| **Client / Brand** | **Lalani Computers** (Mumbai-based IT hardware supplier & systems integrator, **30+ years** of experience) |
| **Live Production URL** | `https://www.lalanicomputers.com` |
| **Office Address (Fort, South Mumbai)** | 59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort, Mumbai, Maharashtra 400001 |
| **Primary Phone / WhatsApp** | `+91 93233 32850` (`https://wa.me/919323332850`) |
| **Primary Email** | `lalanics@yahoo.co.in` |
| **Google Maps Link** | `https://maps.app.goo.gl/gfr5SrUZUbKmEZQ2A` |
| **Social Profiles** | LinkedIn: `https://www.linkedin.com/in/vikrant-lalani-821b5b6` • Instagram: `https://www.instagram.com/lalanicomputers?igsh=MmZka3I4MGRkcWRr` |
| **Local Dev Port** | `http://localhost:3001` (`npm run dev` runs `next dev -H 0.0.0.0 -p 3001`) |
| **Current `HEAD` Commit** | `7952ef3` — `style(mobile): make sticky bar phone button green with white icon` |
| **Git Remotes (push BOTH when deploying)** | `client`: `https://github.com/vikrantlalani/lalani-computer.git`<br>`origin`: `https://github.com/himanklalani/lalani-computer.git` |
| **Hosting** | Vercel (auto-deploys from `main`) + MongoDB Atlas + Brevo SMTP (+ optional Resend & Cloudinary) |
| **Admin Leads Dashboard** | `https://www.lalanicomputers.com/admin/leads/<ADMIN_SECRET_KEY>` |

---

## 2. Business Vision & Evolution (Idea → Final Implemented Product)

### Initial Vision
Build a **high-end, creative-agency-grade corporate website** for Lalani Computers to attract B2B/enterprise clients (SMEs, startups, BFSI, healthcare, manufacturing, infrastructure, BPO/KPO, education) in Mumbai and across India for:
- Enterprise IT hardware procurement (laptops, desktops, workstations, servers, SAN/NAS, networking, printers, UPS, software)
- Turnkey office setups, structured cabling, Wi-Fi, CCTV/security, and AMC support

### Strategic Pivot: Dual-Intent (B2B + B2C) + Dedicated Service Platforms
After initial launch and search-data analysis, the site expanded from B2B-only into:
1. **Dual-intent positioning** across the homepage and computing/repair/accessories hubs (addressing both **corporate fleets** and **individual power users/buyers** — e.g., custom PCs, laptops under ₹50k/₹60k/₹75k, doorstep laptop repair).
2. **Dedicated IT Hardware Repair Platform (`/repair` + `/repair/[slug]`)**: Doorstep pickup across Mumbai MMR & on-site corporate visits, 30-day warranty, embedded booking form (`RepairServiceBooking`).
3. **Dedicated Corporate IT Asset Buyback / ITAD Platform (`/buyback` + `/buyback/[slug]`)**: Bulk laptop fleets, servers/SAN, switches/firewalls; NIST 800-88 data sanitization messaging, immediate RTGS settlement, file upload manifest dropzone (`BulkManifestDropzone`).
4. **Cross-funnel internal linking**: Repair ↔ Buyback "Beyond Economical Repair (BER)" bridges, sibling service grids, and 10+ expert buying guides (`GuideLayout`).
5. **India-first Conversion Engine**: Because Indian B2B buyers frequently abandon multi-field web forms, the sticky conversion dock routes "Request Quotation" **directly to pre-filled WhatsApp chats** by category, alongside one-tap calling and web lead forms.
6. **Full Lead Management Backend**: Contact forms, repair bookings, corporate inquiries, and bulk manifest uploads all save to **MongoDB Atlas**, send instant **Brevo SMTP HTML email alerts** with action buttons (`Dashboard`, `WhatsApp`, `Call`) and attached manifest files, and surface in a secret-key-protected **Admin Leads Dashboard**.

---

## 3. Non-Negotiable Rules & Constraints

Always read [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) before modifying code:

1. **Next.js 16 Warning (`AGENTS.md`)**: This project runs **Next.js 16.2.4** with **React 19.2.4** and **Tailwind CSS v4** — NOT older Next.js 13/14 conventions. In particular, dynamic route `params` are `Promise<{ ... }>` and must be `await`ed. Check `node_modules/next/dist/docs/` before using unfamiliar Next.js APIs.
2. **DO NOT Redesign Frontend for SEO**: Zero layout, styling, color, or animation changes in the name of SEO. All SEO/AEO/GEO improvements must live **under the hood** (metadata, JSON-LD, semantic HTML, `robots.ts`, `sitemap.ts`, `llms.txt`, non-disruptive internal links/content blocks).
3. **Client / Server Boundaries**: Any component using `gsap`, `framer-motion`, hooks, or event handlers must start with `"use client"`.
4. **Animation Cleanup**: Always clean up GSAP `ScrollTrigger` / `gsap.context()` inside `useEffect` return functions to prevent memory leaks.
5. **Brand Logo Integrity**: Do **not** apply `invert` or `brightness-0` filters to brand logos in Navbar/Footer.
6. **Accessibility**: Maintain WCAG 2.1 AA (`aria-expanded`, `aria-label`, `focus-visible` outlines, skip-to-content link in `layout.tsx`).
7. **Indian B2B Conversion UX**: Keep 1-tap WhatsApp deep-linking with pre-filled intent messages as a primary conversion path alongside forms.
8. **Offline Build Caveat**: `src/app/layout.tsx` uses `next/font/google` (`Manrope` & `Syne`). Running `npm run build` without internet access to `fonts.googleapis.com` fails with a font-fetch error. Use `npx tsc --noEmit` for offline verification when needed.
9. **Local vs. Production Env Vars**: `.env.local` is gitignored. Every time a new server-side env var is introduced, it **must** also be added in **Vercel Project Settings → Environment Variables** (Production) and redeployed.
10. **Shared Event-Driven Services**: Any cross-cutting behavior (like email notifications) must live in `src/lib/` and be wired across **every** ingress route (`POST /api/contact`, `POST /api/leads`, etc.).
11. **Git Safety**: Confirm before pushing; when asked to push, push to **both** `client` and `origin` on `main`.

---

## 4. Tech Stack & Dependencies

From [`package.json`](./package.json):

| Category | Package | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | `next` | `16.2.4` | App Router, SSR/SSG, Metadata API, API Routes, Turbopack |
| **UI Library** | `react` / `react-dom` | `19.2.4` | UI rendering |
| **Language** | `typescript` | `^5` | Static typing |
| **Styling** | `tailwindcss` / `@tailwindcss/postcss` | `^4` | CSS-first `@theme` design tokens in `src/app/globals.css` |
| **Animation** | `framer-motion` | `^12.38.0` | Scroll entrances, FLIP shared-element loader/logo bridge, parallax |
| **Animation** | `motion` | `^12.38.0` | Motion utilities |
| **Animation** | `gsap` | `^3.15.0` | `ScrollTrigger`, `CustomEase`, 3D magnetic tilt cards, kinetic menu |
| **Smooth Scroll** | `lenis` | `^1.3.23` | Smooth scrolling |
| **3D / Particles** | `three` + `@types/three`, `@tsparticles/react`, `@tsparticles/slim` | `^0.184.0`, `^3.0.0` | Ambient sparkle particles / 3D effects |
| **Icons** | `lucide-react` | `^1.14.0` | Crisp UI icons |
| **Utilities** | `clsx`, `tailwind-merge`, `react-use-measure` | latest | Class merging & DOM measurement |
| **Database** | `mongoose` | `^9.6.1` | MongoDB Atlas ODM for `Lead` records & base64 manifest storage |
| **Email** | `nodemailer` | `^8.0.7` | Primary email relay via **Brevo SMTP** (300 emails/day free tier) |
| **Email (fallback)** | `resend` | `^6.12.3` | Optional fallback email provider if Brevo SMTP is unset/fails |
| **Linting** | `eslint` / `eslint-config-next` | `^9` / `16.2.4` | Code linting |

### Design System Tokens (`src/app/globals.css`)
- **Primary Blue**: `#1925AA` (`--color-primary`)
- **Primary Dark**: `#121A7A` (`--color-primary-dark`, `--color-text-dark`)
- **Primary Light**: `#4754D6` (`--color-primary-light`)
- **Warm Beige Background**: `#E8E6E0` (`--color-warm-bg1`, `--color-beige`, `--color-text-on-dark`)
- **White Surface**: `#FFFFFF` (`--color-warm-bg2`)
- **Status Colors**: Success `#10B981`, Error `#EF4444`
- **Fonts**: Heading `--font-syne` (`font-heading`), Body `--font-manrope` (`font-sans`) loaded via `next/font/google` in `src/app/layout.tsx`.
- **Note**: `rules.md` lists older hex values (`#FAFAFA`, `#0000CC`, `#111111`); `src/app/globals.css` is the **source of truth** for actual rendered colors.

---

## 5. Complete Architecture & Folder Map

```text
d:\lalani Computers\
├── public/
│   ├── images/                     # Hero poster & parallax images (img1–img6)
│   ├── google6f7764913083947b.html # Google Search Console ownership verification
│   ├── icon.png, icon1.png, logo.png
│   └── llms.txt                    # AI crawler context file (needs update — see SEO doc)
├── src/
│   ├── app/
│   │   ├── globals.css             # Tailwind v4 @theme tokens & marquee keyframes
│   │   ├── layout.tsx              # Root layout: fonts, global JSON-LD, GTM, Navbar, Footer, StickyBar
│   │   ├── page.tsx                # Homepage (Hero + 11 modular sections)
│   │   ├── robots.ts               # Dynamic /robots.txt (blocks /api, /admin, /demo, /_next/static/media/)
│   │   ├── sitemap.ts              # Dynamic /sitemap.xml (53 total URLs: root + 52 routes)
│   │   ├── about/page.tsx
│   │   ├── contact/{layout,page}.tsx
│   │   ├── clients/page.tsx
│   │   ├── clients/industries/{bfsi,bpo-kpo,education,healthcare,infrastructure,manufacturing}/page.tsx
│   │   ├── products/page.tsx
│   │   ├── products/computing/page.tsx
│   │   ├── products/computing/{best-laptops-under-50000,best-laptops-under-60000,best-laptops-under-75000,laptop-buying-guide,leasing-vs-buying-corporate-laptops}/page.tsx
│   │   ├── products/{networking-security,office-electronics,peripherals-power,servers,software}/page.tsx
│   │   ├── products/peripherals-power/workstation-buying-guide/page.tsx
│   │   ├── repair/page.tsx
│   │   ├── repair/[slug]/page.tsx  # SSG from REPAIR_CATEGORIES (src/lib/data/repairData.ts)
│   │   ├── buyback/page.tsx
│   │   ├── buyback/[slug]/page.tsx # SSG from BUYBACK_CATEGORIES (src/lib/data/buybackData.ts)
│   │   ├── solutions/page.tsx
│   │   ├── solutions/{amc-support,custom-pc-builds,data-center,enterprise-servers-mumbai,it-asset-buyback,networking-wifi,office-network-setup-india,office-setup,repairs,server-colocation-mumbai,storage-server-supplier-mumbai,surveillance-security}/page.tsx
│   │   ├── solutions/<pillar>/<guide>/page.tsx  # 10 B2B guide pages (see Section 6)
│   │   ├── privacy/page.tsx & terms/page.tsx
│   │   ├── admin/leads/[secret]/page.tsx        # Secret-key SSR Leads Dashboard (force-dynamic)
│   │   └── api/
│   │       ├── contact/route.ts                 # Public lead ingress (forms + file upload)
│   │       ├── leads/route.ts                   # Admin POST (single + batch CSV import)
│   │       ├── leads/[id]/route.ts              # Admin GET debug / PATCH status / DELETE
│   │       └── leads/[id]/download/route.ts     # Admin GET manifest binary download / Cloudinary redirect
│   ├── components/
│   │   ├── admin/                  # LeadActions, LeadManifestViewer, LeadRowActions, LeadStatusSelect, RefreshButton
│   │   ├── analytics/              # GTMScript.tsx (Consent Mode V2)
│   │   ├── conversion/             # StickyConversionBar, BulkManifestDropzone, CorporateAssetInquiry, RepairServiceBooking
│   │   ├── layout/                 # Navbar, Footer (12-col SEO link grid), LoaderOverlay
│   │   ├── providers/              # CookieConsentProvider
│   │   ├── sections/home/          # 13 homepage section modules
│   │   └── ui/                     # Reusable UI, MorphedMenu, FloatingContactButtons, GuideLayout, FAQAccordion, 3d-folder, etc.
│   ├── lib/
│   │   ├── mongodb.ts              # Cached Mongoose connection helper
│   │   ├── emailNotification.ts    # Centralized Brevo SMTP + Resend fallback HTML email alerts
│   │   ├── loaderState.ts          # Singleton observer coordinating FLIP preloader → Navbar logo
│   │   ├── scrollState.ts          # Singleton observer tracking footer visibility for mobile logo morph
│   │   ├── utils.ts                # cn() class helper
│   │   └── data/
│   │       ├── repairData.ts       # 4 primary slugs (laptop-desktop-repairs, motherboard-component-repair, servers, networking-infrastructure) + 2 aliases (laptop-battery, motherboard-chip-level)
│   │       └── buybackData.ts      # 3 primary slugs (corporate-it-fleets, enterprise-servers-storage, networking-switches-infrastructure) + 3 aliases (bulk-laptops, enterprise-servers, networking-switches)
│   └── models/
│       └── Lead.ts                 # Mongoose Lead schema (with dev hot-reload schema-patch guard)
├── gsc and ga4 data/               # Raw GSC/GA4/Ahrefs/GBP reports (Sep 17 & Nov 11, 2026)
├── leads/                          # Local JSON backup written by /api/contact (dev only)
├── next.config.ts                  # Gzip, AVIF/WebP image config, Cloudinary/Unsplash remotePatterns, 7x 301 redirects
├── CHANGES_LOG.md                  # Historical Sessions 1–8 log + Mistakes & Efficiency Retrospective
├── SEO_PROBLEMS_CHANGELOG.md       # Nov 11 SEO audit & Phase 1 technical fixes log
├── rules.md / AGENTS.md / CLAUDE.md
├── seoplaybook.md / FINALSEO.txt / ai_instructions.md / seracontent.md  # Earlier strategy/content docs
└── (legacy utility scripts: add-canonicals.js, create-guides.js, sitemap_output.xml)
```

*(Other folders like `staging/`, `lalaniseostaging/` exist in root — treat `src/` as the active production app.)*

### Redirects Configured in `next.config.ts` (All Permanent `301`)
| Legacy Source | Destination |
| :--- | :--- |
| `/products/accessories` | `/products/peripherals-power` |
| `/solutions/repairs` | `/repair` |
| `/buyback/bulk-laptops` | `/buyback/corporate-it-fleets` |
| `/buyback/enterprise-servers` | `/buyback/enterprise-servers-storage` |
| `/buyback/networking-switches` | `/buyback/networking-switches-infrastructure` |
| `/repair/laptop-battery` | `/repair/laptop-desktop-repairs` *(Note: causes 2-hop canonical chain because `laptop-desktop-repairs` canonicalizes to `/repair`; recommend redirecting directly to `/repair`)* |
| `/repair/motherboard-chip-level` | `/repair/motherboard-component-repair` |

---

## 6. Key Features & Data Flows

### 6.1 Lead Capture → Persistence → Notification Flow
Every public form submits to **`POST /api/contact`**:
- Public ingress forms: `/contact` page form, `RepairServiceBooking` (on `/repair` & `/repair/[slug]`), `CorporateAssetInquiry`, and `BulkManifestDropzone` (on `/buyback` & `/buyback/[slug]`).
- Processing pipeline (`src/app/api/contact/route.ts`):
  1. **Rate limiter**: In-memory `Map` (5 requests / hour / IP — resets on serverless cold starts).
  2. **Validation**: `name` (≥2 chars), email regex, phone regex (≥7 digits), `city` (≥2 chars).
  3. **File upload handling**: Reads `file` object (`name`, `size`, `type`, base64 `data`). Saves metadata even if `data` is missing; attempts optional **Cloudinary raw upload** if credentials are configured, saving `fileUrl`, and always stores base64 `fileData` in MongoDB as primary persistence.
     - *Client-side gotcha already fixed (`BulkManifestDropzone.tsx`)*: Uses **`useRef` (`fileBase64Ref`)** plus an inline `FileReader` Promise fallback at submit time to avoid React async state stale closures.
  4. **Local JSON backup**: Writes to `leads/leads.json` (masks `fileData` as `"[Base64 Data Stored]"`). On Vercel this filesystem is ephemeral; MongoDB Atlas is the real store.
  5. **MongoDB Atlas**: Connects via cached `dbConnect()` (`src/lib/mongodb.ts`) and saves a `Lead` document (`src/models/Lead.ts`).
  6. **Email Alert**: Calls shared `sendLeadNotification(leadData)` (`src/lib/emailNotification.ts`):
     - Tries **Brevo SMTP** first (`smtp-relay.brevo.com:587`, via Nodemailer), sends to `CONTACT_TO_EMAIL` + optional `NOTIFICATION_CC_EMAIL`, attaches decoded binary manifest file if present.
     - Falls back to **Resend** if SMTP fails or is unconfigured.
     - Email HTML contains 3 one-tap action buttons: **Open in Leads Dashboard**, **WhatsApp Client**, and **Call Client**.

### 6.2 Admin Leads Dashboard (`/admin/leads/[secret]`)
- Protected by matching dynamic URL param `[secret]` against `process.env.ADMIN_SECRET_KEY`.
- `export const dynamic = "force-dynamic"` so every load queries fresh MongoDB data.
- Uses `.select('-fileData').lean()` so base64 blobs don't bloat SSR payloads.
- Timestamps formatted explicitly in **`Asia/Kolkata` (IST)** via `Intl.DateTimeFormat` (fixed UTC bug on Vercel).
- Status pipeline (`LeadStatus`): `new`, `contacted`, `not_contacted`, `followed_up`, `deal_done`, `not_interested`.
- Features: status dropdown (`PATCH /api/leads/[id]`), manual `+ Add Lead` modal (`POST /api/leads` → **triggers Brevo email alert**), CSV batch import (`POST /api/leads` with array body → **does not** send emails to prevent spam), edit/delete (`DELETE /api/leads/[id]`), manifest file download (`GET /api/leads/[id]/download?secret=...` — streams base64 buffer or redirects to `fileUrl`).

### 6.3 Sticky Conversion Bar & Floating Contact Buttons
- **`src/components/conversion/StickyConversionBar.tsx`**: Appears after `window.scrollY > 300`, dismissible per session via `sessionStorage("sticky-bar-dismissed")`. Dispatches `sticky-bar-visibility` custom event so `FloatingContactButtons` hides on mobile when the sticky dock is visible.
  - **Contextual routing**: `/repair` routes show "Book Repair Service" (scrolls to `#service-booking`); `/buyback` routes show "Upload Asset Manifest" (scrolls to `#manifest-dropzone`); `/servers` shows "Request Server RFQ"; `/networking` shows "Consult Network Lead"; all other pages show **"Request Quotation"**.
  - **Quotation Category Selector** (4 options, ALL routing directly to WhatsApp with pre-filled messages):
    1. *Laptop / Desktop* (buy / lease)
    2. *Repair Service* (doorstep pickup & on-site)
    3. *IT Asset Buyback* (corporate hardware valuation)
    4. *Other Hardware / Peripherals* (printers, UPS, monitors, parts)
  - Desktop renders a popover (`w-80`); mobile renders a bottom-sheet with backdrop.
  - **Mobile bar layout** (latest commit `7952ef3`): WhatsApp button (`bg-[#25D366]`), **Phone call button (`bg-[#16A34A]` with solid white icon — Samsung-style green)**, "Request Quotation" button, dismiss `X`.
- **`src/components/ui/FloatingContactButtons.tsx`**: Fixed FAB (`right-6`, hidden on mobile when sticky bar is active) expanding to WhatsApp, Call, and Email.

### 6.4 Analytics & Cookie Consent (Consent Mode V2)
- **`src/components/providers/CookieConsentProvider.tsx`** + **`CookieConsentBanner.tsx`** + **`CookieSettingsButton.tsx`** (in Footer).
- **`src/components/analytics/GTMScript.tsx`**: Reads `NEXT_PUBLIC_GTM_ID`. Sets default Consent Mode V2 state to `'denied'` (`beforeInteractive`), loads GTM unconditionally for cookieless pings (`afterInteractive`), and pushes `gtag("consent", "update", ...)` when user grants analytics/marketing consent.

### 6.5 Homepage Section Stack (`src/app/page.tsx`)
Below-the-fold sections are loaded via `next/dynamic(..., { ssr: true })` to trim initial JS while keeping full SSR HTML for SEO:
1. `HeroSection` (dual-intent eyebrow/copy + quick category links)
2. `RequirementCTASection`
3. `USPStripSection`
4. `ProductCategoryGridSection` (interactive `3d-folder.tsx`)
5. `BrandMarqueeSection` (CSS infinite loop)
6. `ImageShowcaseSection` (Framer Motion 4-col parallax)
7. `SolutionsOverviewSection` (GSAP `ScrollTrigger` + 3D tilt cards)
8. `DeliveryAndServiceSection`
9. `ClientsStripSection`
10. `GuidesOverviewSection` ("Read Before You Buy" — 4 guide cards)
11. `BuybackCTASection`
12. `TestimonialsSection`
*(Plus `FinalCTASection.tsx` exists in `src/components/sections/home/`.)*

### 6.6 Core Motion & Navigation Patterns
- **Unified Kinetic Preloader (FLIP Bridge)**: `LoaderOverlay.tsx` and `Navbar.tsx` share `layoutId="brand-logo"` coordinated via `src/lib/loaderState.ts` singleton observer (no React Context re-render storms).
- **Mobile Footer Logo Morph**: `Footer.tsx` updates `src/lib/scrollState.ts` via `useInView` so the logo transitions cleanly on mobile.
- **`MorphedMenu.tsx`**: Main navigation menu (`Home`, `Products`, `Solutions`, `Repairs`, `Buyback`, `About`, `Clients`, `Contact`).

### 6.7 End-to-End Project Workflows (Visual Flowcharts)

#### A. User Discovery → Conversion Workflow
```mermaid
flowchart TD
    A["Visitor Discovery (Google Search / GBP Maps / AI Answer / Direct)"] --> B["Landing Page (SSR + JSON-LD + GTM Consent Mode V2)"]
    B --> C{"Visitor Intent"}
    C -->|"New Hardware / B2B Fleet"| D["/products & /products/*"]
    C -->|"Office Setup / Network / Server / Colocation"| E["/solutions & /solutions/*"]
    C -->|"Broken Device / Server Fault"| F["/repair & /repair/[slug]"]
    C -->|"Retire Old Fleet / ITAD"| G["/buyback & /buyback/[slug]"]
    C -->|"Research / Comparison"| H["Buying Guides (GuideLayout)"]

    H -->|"Cross-links"| D
    H -->|"Cross-links"| E
    F <-->|"BER Cross-Funnel Bridge"| G

    D --> I["StickyConversionBar / FloatingContactButtons"]
    E --> I
    F --> J["RepairServiceBooking Form"]
    G --> K["BulkManifestDropzone (CSV/XLS/PDF)"]
    I -->|"1-Tap Category Selector"| L["WhatsApp Deep-Link (Pre-filled Intent)"]
    I -->|"Direct Call (tel:)"| M["+91 93233 32850"]
    J --> N["POST /api/contact"]
    K --> N
    B -->|"Contact Page Form"| N
```

#### B. Lead Backend → Notification → Admin CRM Workflow
```mermaid
flowchart LR
    subgraph Ingress["All Lead Entry Points"]
        F1["/contact Form"]
        F2["RepairServiceBooking"]
        F3["CorporateAssetInquiry"]
        F4["BulkManifestDropzone (useRef base64)"]
        A1["Admin + Add Lead Modal"]
        A2["Admin CSV Batch Import"]
    end

    F1 & F2 & F3 & F4 --> API1["POST /api/contact"]
    A1 & A2 --> API2["POST /api/leads (x-admin-secret)"]

    API1 --> V["Rate Limit (5/hr in-memory) + Validation"]
    V --> CL["Optional Cloudinary Raw Upload -> fileUrl"]
    V --> LJ["Dev Backup: leads/leads.json"]
    V --> DB["MongoDB Atlas (Lead Model + base64 fileData)"]
    API2 --> DB

    API1 --> EM["sendLeadNotification() (src/lib/emailNotification.ts)"]
    API2 -->|"Single Lead Only (Skips Bulk CSV)"| EM
    EM -->|"Primary"| BR["Brevo SMTP (smtp-relay.brevo.com:587)"]
    EM -.->|"Fallback"| RS["Resend API"]
    BR --> INB["Sales Inbox (Primary + CC) with Dashboard / WhatsApp / Call Buttons"]

    DB --> ADM["/admin/leads/[ADMIN_SECRET_KEY] (IST Timestamps, -fileData)"]
    ADM -->|"Status Update"| PATCH["PATCH /api/leads/[id]"]
    ADM -->|"Delete"| DEL["DELETE /api/leads/[id]"]
    ADM -->|"Download Manifest"| DL["GET /api/leads/[id]/download"]
```

**Lead Status Lifecycle:** `new` → `contacted` / `not_contacted` → `followed_up` → `deal_done` / `not_interested`

#### C. Runtime Request & Analytics Workflow (Next.js 16 App Router)
```mermaid
sequenceDiagram
    participant U as User Browser
    participant N as Next.js 16 Server / Vercel
    participant G as GTM + GA4 (Consent Mode V2)
    participant C as User Cookie Choice

    U->>N: GET /page (e.g. /buyback)
    N-->>U: SSR/SSG HTML + Metadata + JSON-LD + layout.tsx chrome
    U->>G: gtag('consent','default',{denied}) (beforeInteractive)
    U->>G: Load gtm.js (cookieless pings, afterInteractive)
    U->>C: Accept / Customize Cookie Banner
    C-->>G: gtag('consent','update',{granted/denied})
    U->>U: Scroll > 300px -> StickyConversionBar shows, FAB hides on mobile
```

#### D. Developer Change → Production Deployment Workflow
```mermaid
flowchart LR
    S1["1. Pull latest main from client/origin"] --> S2["2. Develop locally (npm run dev on :3001)"]
    S2 --> S3["3. Verify: npx tsc --noEmit + npm run lint"]
    S3 --> S4["4. Test Build: npm run build (needs internet for Google Fonts)"]
    S4 --> S5["5. Manual QA: Desktop + Mobile (375px), Lead Flow, Metadata/OG"]
    S5 --> S6["6. Update CHANGES_LOG.md / SEO_PROBLEMS_CHANGELOG.md"]
    S6 --> S7["7. Confirm new env vars exist in Vercel Production"]
    S7 --> S8["8. Commit & push BOTH: git push client main && git push origin main"]
    S8 --> S9["9. Vercel Auto-Deploy to www.lalanicomputers.com"]
    S9 --> S10["10. Post-Deploy Check: Live Lead Test + GSC/GA4/Ahrefs"]
```

#### E. Ongoing SEO / AEO / GEO Iteration Workflow
1. **Audit baseline**: Export GSC (28d + 3m), GA4 events, Ahrefs Site Audit, and GBP insights into `gsc and ga4 data/`.
2. **Identify gaps**: Zero-click Page 1 queries, non-indexed URLs, missing JSON-LD schemas, broken images/links, and AI citation gaps.
3. **Implement under the hood** (no frontend redesign): Update metadata via shared helper, JSON-LD schemas, `robots.ts`, `sitemap.ts`, `llms.txt`, and concise AEO answer blocks.
4. **Verify & Deploy**: Check rendered `<head>` tags (`title`, `description`, `canonical`, `og:image`, `twitter:image`) + `git diff`, deploy to `client` & `origin`, validate fixes in GSC, and re-measure after 28 days. *(Full playbook in [`SEO_AEO_GEO_CONTEXT.md`](./SEO_AEO_GEO_CONTEXT.md).)*

---

## 7. Environment Variables Reference (Names Only — NO Secrets!)

Set in `.env.local` locally AND in **Vercel → Settings → Environment Variables → Production**:

| Variable Name | Required? | Used In | Notes |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `robots.ts`, `sitemap.ts` (dev) | Prod defaults to `https://www.lalanicomputers.com` |
| `MONGODB_URI` | **YES** (for leads) | `src/lib/mongodb.ts`, `/api/contact`, `/admin/leads/[secret]` | **Missing from `.env.local.example`** — add it! |
| `ADMIN_SECRET_KEY` | **YES** | `/admin/leads/[secret]`, `/api/leads*`, `emailNotification.ts` | Protects admin dashboard & API routes |
| `SMTP_HOST` | **YES** (Brevo) | `src/lib/emailNotification.ts` | `smtp-relay.brevo.com` |
| `SMTP_PORT` | **YES** (Brevo) | `src/lib/emailNotification.ts` | `587` (STARTTLS) |
| `SMTP_USER` | **YES** (Brevo) | `src/lib/emailNotification.ts` | Brevo SMTP login |
| `SMTP_PASS` | **YES** (Brevo) | `src/lib/emailNotification.ts` | Brevo SMTP key (**set to "No expiration"** in Brevo) |
| `SMTP_FROM` | **YES** (Brevo) | `src/lib/emailNotification.ts` | Must be a verified sender in Brevo (`"Lalani Computers <...>"`) |
| `CONTACT_TO_EMAIL` | **YES** | `src/lib/emailNotification.ts` | Primary recipient (`lalanics@yahoo.co.in`) |
| `NOTIFICATION_CC_EMAIL` | Optional | `src/lib/emailNotification.ts` | Backup CC recipient |
| `RESEND_API_KEY` | Optional | `src/lib/emailNotification.ts` | Fallback if Brevo SMTP fails/unset |
| `RESEND_FROM_EMAIL` | Optional | `src/lib/emailNotification.ts` | Fallback sender |
| `NEXT_PUBLIC_GTM_ID` | Optional | `src/components/analytics/GTMScript.tsx` | **Missing from `.env.local.example`** — required for GA4/GTM! |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Optional | `src/app/api/contact/route.ts` | **Missing from `.env.local.example`** — optional manifest upload |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY` | Optional | `src/app/api/contact/route.ts` | Optional manifest upload |
| `CLOUDINARY_API_SECRET` | Optional | `src/app/api/contact/route.ts` | Optional manifest upload (raw) |

*(Plus `NODE_ENV`, managed automatically by Next.js/Vercel. **Media CDN note:** Site logo, hero background video `Untitled_design_uozjqh.mp4`, 10 partner brand logos in `BrandMarqueeSection.tsx`, and 2 founder photos in `src/app/about/page.tsx` are hosted on Cloudinary cloud `dzc0mfs9z` (`res.cloudinary.com/dzc0mfs9z/...`).)*

---

## 8. Development History & Key Milestones (Chronological)

1. **Pre-Aug 2026 (Foundation & Core SEO)**: Built Next.js 16 site, Tailwind v4 design system, GSAP/Framer animations, Consent Mode V2 GTM, `GuideLayout` + 9 initial IT guides, FAQ accordions + JSON-LD on core pages, dedicated `/repair` & `/buyback` platforms, internal linking Steps 1–4 (cross-funnel bridges, sibling grids, guide links), mobile menu harmonization, 301 for `/products/accessories`.
2. **Session 1–2 (Aug 25–31, 2026)**: Rebuilt `/solutions/repairs`, created `repair-vs-replace-guide` & `workstation-buying-guide`, updated `HeroSection` to dual-intent (B2B + B2C), added `GuidesOverviewSection` to homepage.
3. **Session 3 (Sep 24, 2026 — commits `cc8b1b0` → `f8e6970`)**: Built manifest file upload/download pipeline (`Lead.ts`, `/api/contact`, `BulkManifestDropzone` `useRef` fix, `LeadManifestViewer`, `/api/leads/[id]/download`, `/api/leads/[id]` debug GET) + IST timezone fix in Admin Dashboard.
4. **Session 4 (Sep 30, 2026 — commit `81626dd`)**: Fixed `layout.tsx` `openGraph.images` & `title.template` (`"%s"` to stop double-branding), added 8 missing sitemap URLs, fixed `server-colocation-mumbai` brand suffix. *(Note: GSC data later proved this drove +43.3% daily clicks and +5.09 average ranking improvement!)*
5. **Session 5 (Oct 31, 2026 — commits `92ed8ec` → `442c46c`)**: Added interactive 4-option WhatsApp Quotation Category Selector to `StickyConversionBar.tsx`, built centralized Brevo SMTP notification system (`src/lib/emailNotification.ts`), wired it to both `POST /api/contact` and `POST /api/leads`, documented lessons learned (below).
6. **Session 8 (Nov 11, 2026 — commit `d49346b`)**: Executed SEO Phase 1 — audited GSC/GA4/Ahrefs/GBP reports, blocked `/_next/static/media/` in `robots.ts`, added 6 more 301 redirects in `next.config.ts`, canonicalized `/repair/laptop-desktop-repairs` → `/repair`, restructured `Footer.tsx` into 12-column grid (0 orphan pages), cleaned `sitemap.ts`, updated metadata across 50 pages, created `SEO_PROBLEMS_CHANGELOG.md`. *(⚠️ **Introduced an apostrophe-truncation bug in 6 pages' metadata + omitted `openGraph.images` on child pages — see Section 9!**)*
7. **Dec 1, 2026 (commit `7952ef3`, current `HEAD`)**: Changed mobile phone button in `StickyConversionBar.tsx` to solid Samsung-style green (`bg-[#16A34A] hover:bg-[#15803D]`) with filled white phone icon. Pushed to both `client` and `origin`.

### Past Mistakes & Lessons Learned (Don't Repeat!)
- **The "muna laal" bug**: Email notifications were initially added only to `POST /api/contact`; manual dashboard `+ Add Lead` (`POST /api/leads`) saved to MongoDB silently. **Rule**: Always share cross-cutting services in `src/lib/` across all entry routes.
- **The "gfdsa" bug**: Tested locally where `.env.local` had Brevo creds; live site on Vercel didn't, so live leads saved with zero emails. **Rule**: Always mirror new env vars to Vercel immediately.
- **The WhatsApp vs. Web Links lesson**: For Indian B2B buyers, route quotation categories directly to pre-filled WhatsApp rather than forcing extra page loads.
- **The `BulkManifestDropzone` stale closure bug**: Reading async `FileReader` into `useState` caused `null` on quick submit. Fixed via `useRef` + fallback re-read at submit time.
- **The Phase 1 regex metadata script bug (STILL LIVE — see Section 9!)**: Automated single-quote regex truncated metadata containing apostrophes (`Mumbai's`, `Don't`) and dropped `openGraph.images` via Next.js shallow merge. **Rule**: Always diff metadata output (`git diff`) and verify with a real build/HTML head check after bulk scripts!

---

## 9. Known Bugs, Technical Debt & Immediate Priorities (Read First!)

> **Verified directly against `HEAD` (`7952ef3`) on Dec 21, 2026.**

### 🔴 P0 — Fix Immediately (Live Bugs on Production)
1. **Truncated metadata descriptions from commit `d49346b` (apostrophe regex bug)**:
   - `src/app/page.tsx`: `description: 'Mumbai'` (also in `openGraph` & `twitter`!)
   - `src/app/products/page.tsx`: `description: 'Mumbai'`
   - `src/app/products/peripherals-power/page.tsx`: `description: 'Mumbai'`
   - `src/app/products/computing/laptop-buying-guide/page.tsx`: `description: 'Don'`
   - `src/app/about/page.tsx`: `title: 'About Lalani Computers | Mumbai'`, `description: 'Learn about Lalani Computers, Mumbai'`
   - `src/app/clients/industries/bfsi/page.tsx`: `description: 'Secure branch rollouts, high-availability servers, and endpoint security hardware for Mumbai'`
2. **`openGraph.images` wiped on all 52 child pages**: Next.js shallow-merges `openGraph`, so child pages defining `openGraph: { title, description, url, ... }` without `images` drop `layout.tsx`'s `logo.png`! Fix by adding `images` via a shared `buildMetadata()` helper in `src/lib/seo.ts` (and keeping `twitter.images` too).
3. **Security hygiene on `ADMIN_SECRET_KEY`**:
   - `src/lib/emailNotification.ts` falls back to `"my_secret_key_123"`.
   - `src/app/admin/leads/[secret]/page.tsx` and `src/app/api/leads/[id]/download/route.ts` fall back to `"default_secret"`.
   - `CHANGES_LOG.md` mentions a literal admin path. **Action**: Rotate `ADMIN_SECRET_KEY` in Vercel, remove hardcoded fallbacks (fail closed if unset), and remove secret path strings from docs.

### 🟡 P1 — SEO/AEO/GEO Next Phases
See [`SEO_AEO_GEO_CONTEXT.md`](./SEO_AEO_GEO_CONTEXT.md) for the complete blueprint:
- Fix `src/app/contact/page.tsx` non-www JSON-LD URL (`https://lalanicomputers.com/contact` → `www`), update `public/llms.txt`, unify NAP (`streetAddress`, closing hours `19:00` vs `19:30`, `priceRange`, `@id`), replace Unsplash image in `page.tsx` schema, fix 2-hop redirect `/repair/laptop-battery` → `/repair`.
- Add missing `FAQPage` / `Product` / `OfferCatalog` / `Article` schemas (especially `/products/networking-security`, `/products/office-electronics`, `/products/servers`, `/products/computing`, and the 10 solution buying guides).
- Execute Phase 2 (AEO answer blocks + FAQPage schema on Page 1 zero-click opportunities) & Phase 3 (GEO entity triples, `sameAs`, Mumbai geo/SLA density).

### 🟢 P2 — Nice-to-Have Engineering Improvements
- Update `.env.local.example` with `MONGODB_URI`, `NEXT_PUBLIC_GTM_ID`, and Cloudinary vars.
- Replace in-memory `rateLimitMap` in `src/app/api/contact/route.ts` with Redis/Upstash or remove false expectation (in-memory resets on serverless cold starts).
- Consider upgrading `/products/computing/page.tsx` with dual-intent trust boxes (older pending item from `CHANGES_LOG.md`).
- Remove unused `import { Metadata } from "next";` in `"use client"` file `src/app/contact/page.tsx`.
- Clean up obsolete root scripts (`add-canonicals.js`, `create-guides.js`, `sitemap_output.xml`) once no longer needed.
- Note: `d:\lalani Computers\leads\leads.json` is dev-only local backup; do not commit real customer leads to Git.

---

## 10. Quick-Start Commands for Teammate

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local with values from project owner (see Section 7 for all variable names)

# 3. Run dev server (opens on http://localhost:3001)
npm run dev

# 4. Type-check (works offline!)
npx tsc --noEmit

# 5. Lint
npm run lint

# 6. Production build (requires internet for next/font/google Manrope & Syne)
npm run build

# 7. Git workflow — always push to BOTH remotes on main
git add -A
git commit -m "feat/fix/docs: concise message"
git push client main
git push origin main
```

### Other Key Files Worth Knowing About
- [`SEO_AEO_GEO_CONTEXT.md`](./SEO_AEO_GEO_CONTEXT.md) — **Companion handoff doc**: all GSC/GA4/Ahrefs/GBP data, Phase 1 record, live SEO bug audit, full schema map, and Phase 2–4 execution plan.
- [`SEO_PROBLEMS_CHANGELOG.md`](./SEO_PROBLEMS_CHANGELOG.md) — Detailed Nov 11 Phase 1 problem-by-problem fix log (including all 16 GSC non-indexed URLs).
- [`CHANGES_LOG.md`](./CHANGES_LOG.md) — Historical log of Sessions 1–8 and retrospective learnings.
- [`rules.md`](./rules.md) & [`AGENTS.md`](./AGENTS.md) — Project & Next.js 16 engineering rules.
