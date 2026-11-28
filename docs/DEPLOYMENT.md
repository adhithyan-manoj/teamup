# TeamUp — Deployment & Production Guide

## 1. Architecture Overview
- **Frontend:** React + Vite + TypeScript + Tailwind CSS (Static SPA hosted on Vercel / Netlify)
- **Backend:** Node.js + Express + TypeScript REST API (Hosted on Render / Railway / Fly.io)
- **Database & Realtime:** Supabase PostgreSQL + Supabase Realtime
- **Authentication:** Clerk (Google OAuth + Email/Password)
- **AI Search:** Google Gemini API (`@google/genai`) invoked **only** from Express backend

---

## 2. Database Setup (Supabase)
1. Ensure all 12 SQL migrations in `supabase/migrations/` (`001` through `012`) are applied in order.
2. Verify Supabase Realtime is enabled for `messages`, `conversations`, `conversation_members`, and `notifications`.
3. To grant a user Administrator access, update their role directly in Supabase SQL Editor (never via client API):
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE clerk_user_id = 'user_your_clerk_id';
   ```

---

## 3. Backend Deployment (Express API)
- **Build Command:** `npm --prefix server install && npm --prefix server run build`
- **Start Command:** `npm --prefix server run start`
- **Required Environment Variables (`server/.env`):**
  ```env
  PORT=5000
  NODE_ENV=production
  FRONTEND_URL=https://your-teamup-domain.vercel.app
  CLERK_PUBLISHABLE_KEY=pk_live_...
  CLERK_SECRET_KEY=sk_live_...
  SUPABASE_URL=https://your-project.supabase.co
  SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
  SUPABASE_SECRET_KEY=sb_secret_...
  GEMINI_API_KEY=your_gemini_api_key
  GEMINI_MODEL=gemini-2.5-flash
  APP_TIMEZONE=Asia/Kolkata
  ```
- **Health Check Endpoint:** `GET /api/health`

---

## 4. Frontend Deployment (Vite SPA)
- **Build Command:** `npm install && npm run build`
- **Output Directory:** `dist`
- **Required Environment Variables (`.env`):**
  ```env
  VITE_CLERK_PUBLISHABLE_KEY=pk_live_...
  VITE_SUPABASE_URL=https://your-project.supabase.co
  VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
  VITE_API_BASE_URL=https://your-api-domain.onrender.com/api
  ```
- **Security Check:** Never place `CLERK_SECRET_KEY`, `SUPABASE_SECRET_KEY`, or `GEMINI_API_KEY` in any `VITE_*` variable.

---

## 5. Post-Deployment Verification Checklist
1. Verify `GET /api/health` returns `200 OK`.
2. Sign in via Clerk on the production frontend URL and complete onboarding.
3. Verify player discovery across Changanassery (Town, Perunna, Vazhappally, Kurisummoodu).
4. Create a test match, join as a second user, and verify Realtime match group chat.
5. Test AI Natural Language Search (`POST /api/search/ai`).
6. Verify `/admin` blocks non-admin accounts (`403`) and loads live analytics for admin accounts.
