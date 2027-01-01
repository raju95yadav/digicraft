# DigiCraft Website

Production-ready Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Firebase Cloud Firestore, Cloudinary, and Resend platform for DigiCraft.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **Language:** TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS v4, `shadcn/ui`, Lucide React, Framer Motion
- **Database & Analytics:** Firebase Cloud Firestore & Firebase Analytics
- **Media & Email:** Cloudinary (image uploads) & Resend (notifications/newsletter)
- **Validation:** Zod

## Local Development

1. Copy `.env.example` to `.env.local` and fill in your values.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Verify types, linting, and production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment Variables

| Variable | Scope | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL (`https://www.digicraft.one` in production) |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Public | Firebase web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Public | Firebase auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Public | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Public | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Public | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Public | Firebase app ID |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | Public | Firebase Analytics measurement ID |
| `CLOUDINARY_CLOUD_NAME` | Server-only | Cloudinary cloud name for `/api/upload` |
| `CLOUDINARY_API_KEY` | Server-only | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Server-only | Cloudinary API secret |
| `RESEND_API_KEY` | Server-only | Resend API key for contact & newsletter emails |
| `RESEND_FROM_EMAIL` | Server-only | Verified sender address in Resend |
| `CONTACT_NOTIFICATION_EMAIL` | Server-only | Recipient for `/api/contact` notifications |
| `ADMIN_EMAIL` | Server-only | Administrator login email for `/admin/login` |
| `ADMIN_PASSWORD` | Server-only | Administrator login password |
| `AUTH_SECRET` | Server-only | Random secret (16+ chars) for signing admin session cookies |

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel Dashboard.
3. Framework Preset will auto-detect **Next.js**.
4. Add all environment variables from `.env.example` in **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your production domain).
5. Click **Deploy**. Vercel will run `next build` and serve static pages, dynamic routes, `sitemap.xml`, `robots.txt`, and API routes automatically.
