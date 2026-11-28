# AGENTS.md — Permanent Project Instructions for TeamUp

## 1. Project Purpose
**TeamUp** ("Find your people. Play together.") is an AI-assisted player and gaming matchmaking platform built as a BCA final-year software development project with commercial startup potential.

It operates within a controlled geographical scope (**Changanassery, Kerala**: Changanassery Town, Perunna, Vazhappally, Kurisummoodu — **never** include Fathimapuram) for physical games, and without geographical restrictions for online multiplayer games.

## 2. Approved Technology Stack
- **Frontend:** React.js, Vite, TypeScript, Tailwind CSS, Shadcn UI patterns, Lucide React icons, React Router
- **Backend:** Node.js, Express.js, TypeScript, REST APIs, server-side validation, TypeScript matchmaking algorithms
- **Database:** Supabase PostgreSQL, Supabase Realtime, Supabase Storage (where needed), PostgreSQL functions & transactions, Row Level Security (RLS)
- **Authentication:** Clerk Authentication (React & Express official SDKs, Google sign-in, Email/Password, official Clerk–Supabase third-party auth integration)
- **Artificial Intelligence:** Google Gemini API (`@google/genai` or official JS/TS SDK) accessed **only** through the Express backend for structured natural language player search

### Strictly Prohibited Stack Alternatives
- **Do NOT** use Python anywhere.
- **Do NOT** use Firebase.
- **Do NOT** use Supabase Auth as a replacement for Clerk.
- **Do NOT** replace the Express backend with Lovable Cloud or Supabase Edge Functions.

## 3. Approved Features & Scope
- Supported categories: Outdoor sports (Football, Cricket, Basketball, Volleyball, Tennis), Indoor & recreational games (Chess, Carrom, Badminton, Table tennis, Pool), Online games (PUBG, BGMI, Free Fire, Valorant, Minecraft, Fortnite).
- Game configuration is database-driven, not hardcoded in the frontend.
- Meeting locations are predefined non-bookable gathering places (turfs, grounds, courts, parks, community centres).
- Two global roles: `player` and `admin` (verified on backend; never self-assigned).
- Two age groups: `Below 18` and `18 and above` (with adult-minor private messaging restrictions).
- Instant (`Available Now` with server-persisted expiration) and scheduled availability (`Asia/Kolkata` timezone).
- Match creation with guest position reservations, three joining methods (open, approval-based, private), atomic capacity management, waiting list, and replacement workflow.
- Weighted TypeScript matchmaking engine (no AI/ML scoring, no random scores).
- Real-time personal messaging, match group chat, and community chat via Supabase Realtime + PostgreSQL.
- Friends system, permanent gaming communities, in-app notifications, user blocking/reporting.
- Gemini AI natural language player search (structured filter extraction + backend validation + matchmaking engine).
- Protected Admin Dashboard and database-driven analytics.

## 4. Strictly Excluded Features
Do NOT implement:
- Venue booking, venue owner registration/dashboard, slot reservations, payments, or pricing.
- Automatic team balancing, player ratings/reviews, reliability scoring, tournaments, or leaderboards.
- GPS tracking, external map APIs, live location tracking, or invented kilometre distances.
- Voice-based AI search, multilingual AI assistant, AI match creation, general-purpose AI chatbot, or AI-generated player profiles.
- Voice calls, video calls, file sharing in chat.
- Email, SMS, or browser push notifications.
- Social media posts, stories, reels, followers.
- Separate native mobile app or ML model training.

## 5. Architecture & Coding Standards
- **Frontend → Express REST API → Supabase PostgreSQL** for business logic and critical mutations.
- **Clerk** handles authentication and session tokens; Express verifies Clerk tokens on every protected route.
- **Supabase Realtime** delivers authorized real-time updates to the frontend using valid Clerk tokens.
- Keep business logic in `server/src/services/` and `server/src/algorithms/`, separate from route definitions.
- Keep frontend API calls centralized in `src/services/`.
- Every data-driven UI page must handle loading, empty, error, and success states cleanly.
- Maintain clean white/neutral backgrounds, consistent green accent (`#16A34A` / `green-600`), subtle borders, rounded cards, and accessible targets.

## 6. Security Requirements
- Never trust client-supplied user IDs, roles, compatibility scores, match capacities, or admin permissions.
- Never expose `CLERK_SECRET_KEY`, `SUPABASE_SECRET_KEY`, or `GEMINI_API_KEY` to the frontend (`VITE_*` variables).
- Never bypass Row Level Security without explicit server-side authorization checks.
- Never commit `.env` files with real credentials.
- Never log private messages, auth tokens, or secret keys.
- Never allow non-login fictional profiles to impersonate authenticated accounts.

## 7. Development Phase Rules
1. Read `AGENTS.md` and `docs/IMPLEMENTATION_STATUS.md` before starting any phase.
2. Implement **only** the currently assigned phase (1 through 10).
3. Do not implement future phases without explicit authorization.
4. Preserve working functionality and avoid unnecessary rewrites.
5. Test, verify, update `docs/IMPLEMENTATION_STATUS.md`, and stop with the phase completion report after each phase.
6. Never claim unexecuted tests passed or simulate external connections when credentials are missing.
