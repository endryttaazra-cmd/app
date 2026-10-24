# PRD — CandiSemarang.id (Portal ODCB Ancient Sites Semarang)

## Original Problem Statement
Interactive academic competition website by Class X-8 SMA N 5 Semarang on ancient historical sites (ODCB) of Semarang (7th–13th century). Warm parchment / royal maroon / antique gold theme. Interactive Java-Semarang Leaflet map with animated pins, site drawer with BRT Trans Semarang routes and Grab/Gojek deep-links, ODCB detailed panels, team profile section, SFX with mute toggle. Modular JSON data for direct manual editing.

## Architecture
- Frontend-only React (SPA) with react-leaflet + OpenStreetMap tiles
- All content in `/app/frontend/src/data/sitesData.js` (single source of truth — sites, categories, century filters, team, deep-link helpers)
- Web Audio API SFX (no external audio files) via `SfxContext` + `useSfx` hook
- Component structure: Navigation, HeroMap (+ SiteDrawer + IntroZoom), SitesGrid (+ SiteCard + PhotoCarousel + filters), TeamSection, Footer

## Core Requirements
- Interactive draggable/zoomable map centered on Semarang with animated maroon+gold signal pins
- Click pin → drawer with era/kingdom, history, BRT corridor+halte+fare, Grab/Gojek/Google Maps deep-links, "Lihat Detail Lengkap Situs" CTA that scrolls to site card
- Category filters (Candi / Petirtaan / Prasasti / Situs) + Century filters (7–13 M)
- Team X-8 profile cards with photo, role, portfolio, email/IG/LinkedIn
- SFX mute toggle in top nav with pulsing gold indicator
- Fully responsive (mobile menu, adaptive grids)
- Warm parchment (#F9F5EC) + maroon (#7A1C1C) + gold (#C5A059) palette; Cinzel serif + Plus Jakarta Sans + JetBrains Mono

## What's Been Implemented (Feb 6, 2026)
- 8 placeholder ODCB sites with realistic Semarang coordinates, BRT routes, and imagery
- 4 team members from Class X-8 SMA N 5 Semarang
- Modular editing: single JSON file drives entire site
- Animated pulsing Leaflet pins (divIcon HTML)
- Site drawer with slide-in animation, photo carousel per card
- SFX events on pin click, hover, filter select, drawer open/close

## Update (Jun 2026) — ODCB Section Redesign per User Mockup
- ODCB catalog is now a **gallery of gold photo frames** (`SitesGrid.jsx` → `SiteFrame`); clicking a frame opens `SiteDetailModal.jsx` (full-screen overlay, ESC/X/backdrop closes)
- Modal layout follows the hand-drawn mockup: Title box · Background/History/Location · Excavation/Field Research/Interview/Analysis · Community Hub · Call (tel: link) · Credit | 2×2 multi-angle photo grid (lightbox with prev/next) · "Go to Gojek" + Grab + Google Maps · BRT route box | right sidebar **Measurement Tools** (`MeasurementTool.jsx`: cm/in/ft toggle, H/W/L, compare-with-object bar chart, virtual ruler slider)
- `sitesData.js` schema extended per site: `photos[{src, angle}]` (4 angles), `dimensions{height,width,length,estimated,note}`, `research{excavation,fieldResearch,interview,analysis}`, `community{name,role,phone}`, `credits[]`
- Map drawer "Full Site Details" now opens the modal directly
- Placeholders still in use: photos (Unsplash/Pexels), community phone numbers (+62 812-0000-000X), estimated dimensions except Don Bosco yoni (78×85×130 cm measured)

## Update (Jun 2026) — Site removal (user edit)
- "Lingga Headstone at TPU Giriloyo" removed entirely from `sitesData.js` (and its photos folder). Catalog is now **8 sites**; map pins, AI copy ("eight sites"), ranking caption updated. Map caption expands BRT → "Bus Rapid Transit — Trans Semarang".

## Update (Jun 2026) — Community Reporting & cleanup
- `components/ReportSection.jsx` (#report, before Footer): hotline **0851 7329 6133** (tel: + WhatsApp deep link with prefilled report text, optional GPS attach via LocationContext), 4-step guidance, Law 11/2010 note. Nav link "Report a Find".
- All site `community.phone` → 0851 7329 6133. All "Class X-8" wording → "SMAN 5 Semarang" (institution).
- MeasurementTool: virtual ruler slider removed (user feedback) → replaced with "Height vs. other ODCB sites" ranking bars (current site highlighted).

## Update (Jun 2026) — Real field photos
- Team: 4 real founders (Endrytta Azra G.F., Ratu Breanna A.A., Roroayu Amyra Jasmine, Starla Venuzuela Maharany) with photos in `/public/images/team/*.webp`, real emails & Instagram handles. Roles/portfolio text are agent-written placeholders — user may refine. LinkedIn/age fields optional (hidden when absent).
- Makam Dowo: 4 user photos at `/public/images/sites/makam-dowo-sumurrejo/{1-4}.webp` (17 Jan 2026). **All 9 sites now use real field photos**; placeholder image pool/helpers removed from sitesData.js.
- Lingga Sukolilo: 4 user photos at `/public/images/sites/lingga-sukolilo-pleburan/{1-4}.webp`; real measurements (41 × 25 × 20 cm carved stone; grave 3.4 m; small stone 25×20×16; fragment 27×22×13) → estimated=false. Remaining placeholder site: 1 (Makam Dowo).
- Lingga Makam Dukuh: 4 user photos at `/public/images/sites/lingga-makam-dukuh/{1-4}.webp`. Remaining placeholder sites: 2 (Sukolilo, Makam Dowo).
- Yoni Klentengsari: 4 user photos at `/public/images/sites/yoni-klentengsari-pedalangan/{1-4}.webp`. Remaining placeholder sites: 3 (Makam Dukuh, Sukolilo, Makam Dowo).
- Yoni Don Bosco (16 Jan 2026) & Lingga Giriloyo (18 Feb 2026): 4 user photos each at `/public/images/sites/<id>/{1-4}.webp`. Remaining placeholder sites: 4 (Makam Dukuh, Klentengsari, Sukolilo, Makam Dowo).
- Watu Lumpang Sendangguwo: 4 user photos at `/public/images/sites/watu-lumpang-sendangguwo/{1-4}.webp`; real measurements applied (79 cm H, 1.26 m across, 47 cm top; companion carved stone 3.59 m × 29 cm) → `dimensions.estimated=false`. Remaining placeholder sites: 6.
- Branding (user edit): nav title "Path-Finder", tagline "Web-Based Archaeological Navigation System for Temple Sites in Semarang City". Team cards: "Student of SMAN 5 Semarang"; real roles — Endrytta: Project Coordinator · Web Engineer; Ratu: Researcher · Content Manager; Roroayu: Partnership Coordinator · Networking Coordinator; Starla: Project Leader · Web Developer.
- Lingga Kedungpane: 4 user photos at `/public/images/sites/lingga-kedungpane-mijen/{1-4}.webp` (same rotation/resize). Remaining placeholder sites: 7.
- Lingga Sentono: 4 user photos saved to `/frontend/public/images/sites/lingga-makam-sentono/{1-4}.webp` (rotated 90° CW to portrait, resized to 1400px). Referenced in `sitesData.js` `photos`. Other 8 sites still use placeholder photos.
- Convention for new site photos: `/public/images/sites/<site-id>/N.webp`, then edit `photos` array (src + angle label).
- Backend `POST /api/chat/stream` (SSE) → `emergentintegrations` LlmChat, model **anthropic/claude-sonnet-5-5**, `EMERGENT_LLM_KEY` in backend/.env. Stateless: frontend sends `history` + `context` (site data built from sitesData.js) each turn; no DB persistence (user choice).
- Frontend: `hooks/useHeritageChat.js` (streaming fetch, in-memory history, `buildSiteContext`/`buildAllSitesContext`), `components/ChatPanel.jsx` (shared UI, react-markdown), `AiChatWidget.jsx` (floating global guide, bottom-right), `SiteAiBox.jsx` ("Ask AI about this site" inside SiteDetailModal).

## Update (Jun 2026) — Location-aware BRT Route Planner
- `data/brtData.js`: Trans Semarang 8 corridors with ordered stops (APPROXIMATE coords, editable), fare/transfer/hours info. `lib/brtRouting.js`: haversine, nearest stop, `planRoute` (direct or 1 transfer within 300 m), Google Maps transit deep link.
- `context/LocationContext.jsx`: browser geolocation (idle/locating/granted/denied/unsupported) + manual "Start from…" BRT stop fallback; shared by planner and AI.
- `components/BrtRoutePlanner.jsx` replaces static BRT box in modal: Use my location → distance to site + step-by-step plan (walk → corridor → transfer → walk); manual stop picker; "Live transit directions in Google Maps" (origin = user/stop). Static site.brt shown until an origin exists.
- Heritage Guide AI receives VISITOR LOCATION context (distances + computed plans) → answers "how do I get there from here". "Share location" button in chat header.
- Limitation: Trans Semarang has no public real-time API; live arrivals delegated to Google Maps.

## Update (Jun 2026) — BRT Route Drawn on Leaflet Map
- `components/BrtMapOverlay.jsx`: when a site is selected on the map, draws corridor polylines (corridor colours), stop circles with tooltips, Board/Transfer/Alight labelled markers, dashed walking legs, user "You are here" dot; auto fitBounds. Without a user origin it draws the corridor nearest the site + nearest stop.
- `HeroMap.jsx`: selection (`selectedId`, lifted to App as `mapSiteId`) is now separate from the drawer; legend card over the map (corridor chips, "Route from me", Details, Clear). Drawer has "Show BRT route on the map"; SiteDetailModal has "Show this route on the map" (closes modal → scrolls to map → draws route).
- "Show all BRT corridors" toggle (top-right of map): `AllCorridorsLayer` draws all 8 corridors + stops with tooltips; desktop legend list / mobile chip row, tap a corridor to highlight (others dim).

## Prioritized Backlog
- P1: Replace placeholder site photos (4 angles/site) with real field documentation from user → edit `photos` in sitesData.js
- P1: Replace placeholder community phone numbers & confirm caretaker names → `community` in sitesData.js
- P1: Fill real H/W/L measurements (currently estimated except Don Bosco) → `dimensions` in sitesData.js
- P1: Exact BRT stops & Gojek pickup points per site (user to send)
- P1: Replace placeholder team photos/names with real X-8 data
- P1: Add real audio files (parchment slide, gamelan chime) — currently Web Audio API synthesis
- P2: Bilingual toggle (ID/EN)
- P2: Timeline/scrollytelling era-line component
- P2: Downloadable research PDF per site
- P3: Admin panel with FastAPI+Mongo backend for dynamic edits
