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

## Prioritized Backlog
- P1: Replace placeholder team photos/names with real X-8 data
- P1: Add real audio files (parchment slide, gamelan chime) — currently Web Audio API synthesis
- P2: Bilingual toggle (ID/EN)
- P2: Timeline/scrollytelling era-line component
- P2: Downloadable research PDF per site
- P3: Admin panel with FastAPI+Mongo backend for dynamic edits
