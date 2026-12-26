# School Automation — Master Project Guide

> Upload this file in any future AI chat to restore full context on architecture, rules, modules, and client onboarding.

## 1. Folder Structure
- `schools/master-modules/` — Reusable, plug-and-play modules (Auth, Attendance, Fees, Admission, Admin Panel, Teacher Panel, Student Portal, WhatsApp Auto).
- `schools/demo-school/` — Working demo/sample app for showcasing to schools.
- `schools/clients/<client-name>/` — Separate white-label deployment for each real school client.

## 2. Core Architecture Rules
1. **Plug-and-Play Modules:** Every feature lives in its own module folder and can be toggled ON/OFF via `src/config/modules.config.ts`.
2. **Custom Branding per School:** School name, logo, and colors are controlled from `src/config/theme.config.ts` (CSS variables). Never hardcode school names or colors in UI components.
3. **Security First:**
   - Staff (Principal/Admin/Teacher) use Email + Password + Role-based JWT (`HttpOnly` cookie) + optional WhatsApp OTP (2FA).
   - Students/Parents use Roll Number + DOB (Read-Only access, rate-limited).
   - All API keys (Gemini, WhatsApp Cloud API, Supabase) stay strictly server-side in `.env`.
   - Database uses PostgreSQL (Supabase) with Row Level Security (RLS).
4. **Client Ownership:**
   - Each school gets its own deployment (Vercel/Render), its own Supabase DB, its own Gemini API key, and its own Meta WhatsApp Cloud API account.

## 3. Modules List
- `auth` — Staff login, Student Roll No + DOB login, Role guards, Rate limiting.
- `admin-panel` — Principal/Admin dashboard, Teacher leave approval, Overview stats.
- `teacher-panel` — Mark attendance, Syllabus/Chapter tracker, Notes upload, Leave apply.
- `student-portal` — View Result (PDF), Attendance, Time Table, Download Notes.
- `attendance` — Present/Absent/Late tracking + Absent WhatsApp alert trigger.
- `fees` — Pending fees tracking + Monthly WhatsApp reminder trigger.
- `admission` — AI admission enquiry + Lead capture.
- `whatsapp-auto` — Meta WhatsApp Cloud API + Gemini AI integration (plugged in last).
