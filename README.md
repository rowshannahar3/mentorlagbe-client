# MentorLagbe Client

The web app for **MentorLagbe**, a smart tuition and mentorship platform. Students and guardians find verified tutors by subject, class level, mode and budget. Tutors post batches or 1-on-1 mentorship. Admins moderate listings, manage users and track subscription revenue.

- **Live site:** https://mentorlagbe-rowshan.vercel.app/
- **Server repository:** https://github.com/rowshannahar3/mentorlagbe-server

## Features

**Public**
- Sticky navbar that turns to glass on scroll, with an auth-aware user menu
- Hero with search, subject marquee, featured tuitions, pricing, how it works, popular subjects, live counters and testimonials
- Light and dark themes with a toggle (follows the system setting on first visit)
- Browse tuitions with server-side search, filters (subject, class level, mode), sorting and pagination
- Tuition details with tutor summary and reviews; only students can apply, and duplicate applications are blocked
- Email and password sign up and sign in with validation and role selection, plus optional Google login
- Stripe Checkout for Pro plans, with success and cancel pages

**Dashboards** (collapsible sidebar, mobile drawer, reusable stat cards)
- **Student:** overview, my applications (cancel while pending, review once accepted), saved tuitions
- **Tutor:** overview, post tuition with live preview, manage tuitions (edit, delete, open or close), manage applicants
- **Admin:** platform overview, user and role management, tuition approvals, payment transactions
- **All roles:** profile update with direct image upload

**Quality**
- Skeleton loaders, custom 404 and error pages, toast notifications for every action
- Responsive from mobile to desktop, keyboard-friendly and labelled for screen readers

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and React
- [Tailwind CSS](https://tailwindcss.com/) v4 and [DaisyUI](https://daisyui.com/)
- [BetterAuth](https://www.better-auth.com/) client with the JWT plugin
- lucide-react, next-themes, sonner
- Fonts: Bona Nova and DM Sans (self-hosted through Fontsource)

## Getting started

Requirements: Node.js 20 or newer, and the [MentorLagbe server](https://github.com/YOUR-USERNAME/mentorlagbe-server) running.

```bash
git clone https://github.com/YOUR-USERNAME/mentorlagbe-client.git
cd mentorlagbe-client
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create `.env.local` from `.env.example`.

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the MentorLagbe API, without a trailing slash |
| `NEXT_PUBLIC_GOOGLE_ENABLED` | Set to `true` to show the Google sign-in button |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |

## How authentication works

BetterAuth runs on the Express server. This app proxies `/api/auth/*` to it (see `next.config.mjs`), which keeps the session cookie first-party on the client domain. For protected API calls the client requests a short-lived JWT from BetterAuth and sends it as a bearer token. Role checks are enforced on the server.

## Project structure

```
src/
  app/            Routes (public pages, auth, payment, dashboards)
  components/     UI, home sections, auth forms, dashboard shell
  lib/            API client, hooks, constants, auth client
public/           Logo and self-hosted font files
```

## Deployment

Deploy to [Vercel](https://vercel.com/). Set `NEXT_PUBLIC_API_URL` before the first build, because the auth proxy reads it at build time.

## Author

Built by Rowshan Nahar.
