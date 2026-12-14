# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary customer is a business owner or decision-maker evaluating who should build
their digital infrastructure. The intended audience is deliberately broad (confirmed
with the user):

- **India-based SMBs and local service businesses** — clinics, practices, and
  finance/lending operators who need a real website and/or internal software. This is
  who the studio has shipped for so far.
- **Early-stage founders** building a first digital product.
- **Broader businesses** that need better digital infrastructure, not India-specific.

Their job on this site: judge whether Startup Setup can actually build real websites
and real software (not templates), and then reach out to start a project.

## Product Purpose

Startup Setup is a **digital product studio** that designs and builds:

1. Custom business websites
2. Custom business software
3. Automation and AI — positioned as capabilities built *into* websites and software,
   not as three unrelated services.

The website is itself a sales instrument: it must demonstrate the studio's capability
well enough to become part of the pitch. Success = qualified prospects make contact /
start a project.

## Positioning

The studio builds **the real system behind the interface** — software, not just pretty
screens — built around how the client's business actually works, delivered through
**direct collaboration with the people building it**. A neighboring product can't
truthfully copy the combination of: real custom software (CRMs, portals, automation,
AI tools) + direct builder access + honest, no-fake-proof presentation.

Explicitly **not**: cheap agency, freelancer portfolio, generic marketing agency,
AI wrapper, or template shop.

## Operating Context

- **Contact channels (all real, present in the build):** on-site enquiry form (wired to
  Formspree, endpoint `mgawznvr`), WhatsApp and phone **+91 74250 44822**
  (`wa.me/917425044822`, `tel:`), email **contact@startupsetup.in**, Instagram
  **@startupsetup.in**, and Facebook (`profile.php?id=61577756885015`). The studio wants
  all of these available as ways to reach out, not a single funnel. WhatsApp is a primary
  channel both for reaching the studio and inside the software it builds (status updates,
  booking confirmations) — consistent with the India SMB context.
- **Pricing anchors (real — do not invent tiers, discounts, or urgency):** Website ₹19,999;
  Website + Google Business Profile ₹24,999; Custom software — custom pricing ("scoped around
  your business"). (Confirmed with the owner 2026-12-02 as the current, live figures.)
- **Deployment:** site ships at `startupsetup.in` via Cloudflare (default build) and a
  committed GitHub Pages static snapshot (see `CLAUDE.md`).

## Capabilities and Constraints

- **Websites** offer: custom design, booking, WhatsApp/call, lead capture, SEO-ready
  structure, mobile-first.
- **Custom software** offers: CRMs, dashboards, business workflows, integrations,
  automation, internal tools.
- **Automation & AI** are embedded capabilities within the above, not standalone products.
- **Honesty constraints (binding):** never fabricate testimonials, statistics, clients,
  customer logos, or project screenshots. Private client systems must be shown as clearly
  labeled *illustrative recreations* of the workflow (not the actual UI), presented as
  "Private client system / Demo available on request." Never expose confidential URLs or
  fabricate live links for private work.
- **Terminology in use:** "Selected work", "Private business software", "Demo available on
  request", "Reference available on request".

## Brand Commitments

- **Name:** Startup Setup. Domain: `startupsetup.in`.
- **Team reality (confirmed):** a small studio of ~2–5 people. "You work directly with the
  people building it" and direct collaboration are real differentiators. Future copy must
  **not** claim a large team or dozens of projects.
- **Voice:** premium, technical, practical, business-focused, modern, confident, and above
  all honest — honesty is valued over social proof.
- **Assets:** "Startup Setup" wordmark; `favicon.ico`, `apple-touch-icon.png`, `og-image.png`
  in `public/`; project screenshots in `public/work/`.
- **Social:** Instagram `@startupsetup.in`, Facebook (`profile.php?id=61577756885015`).
- A coherent visual identity already exists in the codebase (design tokens in
  `src/styles.css`; Inter Tight + JetBrains Mono). It is not expanded here — capture it via
  `/impeccable document` (DESIGN.md).

## Evidence on Hand

Six real projects. The portfolio should communicate breadth without pretending to have
dozens of projects.

**Public websites (live, with real screenshots in `public/work/`):**
- Arise Physiotherapy — `arisephysiotherapy.com` (healthcare)
- Ilona Clinics — `ilonaclinics.com` (dermatology + endocrinology)
- PhysioZen — `physiozenphysiotherapycentre.com` (physiotherapy)

**Private business software (real but confidential — shown as illustrative recreations,
not actual UI; see `src/components/site/SelectedWork.tsx`):**
- Saral Vidya — education-loan management CRM (domestic & abroad loans, document tracking,
  stage-wise pipeline, WhatsApp updates)
- Realfinserv Status Portal — loan application + status portal with automatic WhatsApp
  updates on every status change
- AI Bank Statement Analyzer — parses bank-statement PDFs into a structured financial
  summary with EMI detection

**Absence to respect:** no verified testimonials exist yet ("we can add real testimonials
later"). Do not fabricate any. No customer metrics/statistics are available to cite.

## Product Principles

1. **Honesty over social proof.** Never fabricate clients, testimonials, or metrics; state
   an absence rather than fill it.
2. **Real software behind the interface.** They build the system, not just the screens.
3. **Built around the client's workflow.** The business doesn't adapt to the software.
4. **Direct collaboration.** The client works with the people who build it.
5. **The website is the proof.** The site itself must demonstrate the studio's capability.
