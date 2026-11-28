# TeamUp

**Find your people. Play together.**

TeamUp is an AI-assisted player and gaming matchmaking platform built with React, TypeScript, Tailwind CSS, Node.js/Express, Supabase PostgreSQL, Clerk Authentication, and Google Gemini AI.

It helps players in **Changanassery, Kerala** (Changanassery Town, Perunna, Vazhappally, Kurisummoodu) find teammates for outdoor and indoor sports, and connects online gamers globally without location restrictions.

---

## Technology Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Lucide React, React Router
- **Backend:** Node.js, Express, TypeScript (to be initialized in Phase 2)
- **Database & Realtime:** Supabase PostgreSQL + Realtime + RLS
- **Authentication:** Clerk (Google + Email/Password + Clerk–Supabase integration)
- **AI:** Google Gemini API (structured natural language player search via Express backend)

---

## Project Structure

```text
TeamUp/
├── src/                  # React + TypeScript frontend
│   ├── components/       # Reusable UI and layout components
│   ├── pages/            # Application pages & route views
│   ├── layouts/          # Public & authenticated app shell layouts
│   ├── services/         # API client foundation
│   ├── types/            # Shared TypeScript interfaces
│   └── utils/            # Helper utilities
├── server/               # Express + TypeScript backend (Phase 2+)
├── supabase/             # SQL migrations & seed scripts (Phase 2+)
├── scripts/              # Demo data & account scripts (Phase 3+)
├── docs/                 # Project requirements, status, architecture docs
├── AGENTS.md             # Permanent AI & engineering instructions
├── .env.example          # Frontend environment variable template
└── package.json
```

---

## Getting Started (Frontend — Phase 1)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in values as each phase is enabled:
   ```bash
   cp .env.example .env
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Type-check and build:**
   ```bash
   npx tsc --noEmit
   npm run build
   ```

---

## Development Phases

This project is built systematically across 10 phases. See [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md) for current progress.
