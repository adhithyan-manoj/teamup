# TeamUp — Project Requirements Specification

**Tagline:** Find your people. Play together.  
**Type:** BCA Final-Year Software Development Project (with commercial startup potential)  
**Geographical Scope (Physical Games):** Changanassery, Kerala — Changanassery Town, Perunna, Vazhappally, Kurisummoodu (Fathimapuram excluded). Online games have no geographical restrictions.

---

## 1. Core Objectives
1. Help users discover suitable players for physical and online games.
2. Reduce the difficulty of finding additional teammates.
3. Connect players based on game interests, availability, language, locality, and playing preferences.
4. Provide intelligent recommendations using a deterministic weighted backend matchmaking algorithm.
5. Integrate Google Gemini AI for natural language player search (structured filter extraction only).
6. Enable real-time communication (personal, match group, community) and match coordination.
7. Support friendships and long-term gaming communities.
8. Handle player cancellations via waiting lists and replacement invitations.
9. Demonstrate the platform with a realistic dataset (150 fictional profiles + 5 authenticated demo accounts).
10. Build a clean, extensible architecture suitable for future commercial growth.

---

## 2. Technology Stack
- **Frontend:** React.js, Vite, TypeScript, Tailwind CSS, Shadcn UI components, Lucide React, React Router
- **Backend:** Node.js, Express.js, TypeScript
- **Database & Realtime:** Supabase PostgreSQL, Supabase Realtime, RLS, PostgreSQL functions/transactions
- **Authentication:** Clerk (Google & Email/Password, official Clerk–Supabase integration)
- **AI:** Google Gemini API (official JS/TS SDK, structured output, backend-only)

---

## 3. Supported Games (Initial 16)
- **Outdoor Sports:** Football, Cricket, Basketball, Volleyball, Tennis
- **Indoor & Recreational:** Chess, Carrom, Badminton, Table tennis, Pool
- **Online Games:** PUBG, BGMI, Free Fire, Valorant, Minecraft, Fortnite

All games, areas, and meeting locations are stored in PostgreSQL and manageable via the Admin Dashboard.

---

## 4. User Roles & Safety
- **Player:** Register, onboard, manage profile & availability, discover players/matches, create/join matches, invite players, chat, add friends, join/create communities, block/report users.
- **Administrator:** Manage users, games, areas, meeting locations, matches, communities, reported accounts, and view database-driven analytics.
- **Safety:** Two age groups (`Below 18`, `18 and above`), adult-minor private messaging restrictions, user blocking & reporting, private contact protection, and public meeting place recommendations.

---

## 5. Required Pages (21 Functional Views)
1. Landing page (`/`)
2. Sign-in page (`/sign-in`)
3. Registration page (`/sign-up`)
4. Onboarding page (`/onboarding`)
5. Personalized homepage (`/home`)
6. Player discovery page (`/discover/players`)
7. Match discovery page (`/discover/matches`)
8. Match creation page (`/matches/create`)
9. Match details page (`/matches/:id`)
10. Player profile page (`/players/:id`)
11. Edit profile page (`/profile/edit`)
12. Availability management (`/profile/availability`)
13. My Matches page (`/my-matches`)
14. Friends page (`/friends`)
15. Community discovery page (`/communities`)
16. Community details page (`/communities/:id`)
17. Community creation dialog/page (`/communities/create` or modal)
18. Messages page (`/messages`)
19. Notifications page (`/notifications`)
20. Account settings page (`/settings`)
21. Admin dashboard (`/admin`)

---

## 6. 10-Phase Development Plan
1. **Phase 1:** Project foundation and UI
2. **Phase 2:** Clerk authentication and onboarding
3. **Phase 3:** Database schema and demonstration dataset
4. **Phase 4:** Player profiles and discovery
5. **Phase 5:** Match management
6. **Phase 6:** Smart matchmaking engine & personalized homepage
7. **Phase 7:** Real-time communication & notifications
8. **Phase 8:** Friends, communities, and waiting-list replacements
9. **Phase 9:** Gemini AI natural language player search
10. **Phase 10:** Admin dashboard, analytics, testing, and deployment
