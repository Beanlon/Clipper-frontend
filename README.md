# Clipper

Local-first Whop clipping desk — Cutline-style studio with brief → scenes → compliance → export.

**Stack:** Next.js (App Router) · React · TypeScript · Tailwind CSS  
**Visual SoT:** [Lovable Clip Studio](https://lovable.dev/projects/2a1d3ed1-1468-50c4-83f5-4ef408085273)

## Screens (P0)

| Route | Screen |
|---|---|
| `/login` | Sign in (mock auth → localStorage) |
| `/library` | Local library grid (ready / processing / draft) |
| `/create` | Source + Whop brief parse + clip style |
| `/scenes` | Filmstrip In/Out slider + 9:16 live preview |
| `/result` | Preview · compliance checklist · Save / Edit |
| `/editor` | Cutline NLE (clips rail · 9:16 preview · Score & Script · T1/V1/A1) |
| `/settings` | Defaults + local storage + sign out |

## Studio tokens (Lovable Cutline)

| Token | Value |
|---|---|
| `bg/app` | `#F7F5F2` |
| `bg/panel` | `#FFFFFF` |
| `bg/stage` | `#EBE7E2` |
| `accent` | `#E8792B` ≈ `oklch(0.646 0.21 38)` |
| `ink` | `#1C1916` (primary buttons / Export) |
| Fonts | Space Grotesk · IBM Plex Mono |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with any email/password (mock).

```bash
npm run build   # production build
npm start       # serve production build
```

## Local storage (MVP)

- Auth session, create settings, brief stub, and scene ranges use `localStorage`.
- Upload / YouTube ingest are UX stubs — no cloud media.
- **Save to device** downloads a placeholder text file (real MP4 export lands with the backend worker).

## Flow

```
Login → Library → Create (source + Whop brief + Captions/Framing/Language)
  → Scenes (slider) → Generate → Result (compliance)
  → Save to device | Open ClipEditor → Library
```
