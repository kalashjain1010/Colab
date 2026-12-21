# Cre8Team

Post a project, find the people to build it with. People list side projects, nonprofit work and early-stage ideas with the role, skills and work type they need; others filter the board by what they're good at and apply in a minute; the poster reviews applicants and unlocks contact details for the ones they're interested in.

**Live:** [cre8-iota.vercel.app](https://cre8-iota.vercel.app)

Built by [Kalash Jain](https://github.com/kalashjain1010) together with an international team of collaborators.

![Cre8Team landing page](docs/screenshots/after-desktop-landing.png)

## Features

- **Searchable project board**: full-text search over titles, roles, skills and descriptions, plus filters for work type (remote / hybrid / on-site) and skills, and sorting. Filters live in the URL, so a filtered view can be shared or bookmarked.
- **Structured posts**: role, work type and up to 8 skill tags, with inline validation and character counters.
- **Skill suggestions**: while you write a post, skills mentioned in the title, role or description (for example "Django" suggests Python, "Postgres" suggests SQL) appear as one-click chips. Matching runs in the browser with no API.
- **At-a-glance cards**: relative "posted 3 days ago" dates, applicant counts and a "New" badge for posts from the last 48 hours.
- **Apply in a minute**: the form is prefilled from your account, and after applying you can see your status ("Application sent" or "The poster is interested").
- **Dashboard**: *My posts* (with applicant counts) and *My applications* (with status).
- **Private applicant review**: only the poster can read applicants (enforced by Firestore rules), and phone and email are shown only after the poster marks someone as interested.
- **Shareable project pages**: per-project titles, descriptions, canonical URLs and generated Open Graph / Twitter images.
- Accessible by default: skip link, visible focus rings, labelled controls, `aria-live` result counts, and motion that respects `prefers-reduced-motion`.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Metadata API, `next/og`) + React 19 + TypeScript
- [Tailwind CSS 3.4](https://tailwindcss.com/) with a small design-token theme (`tailwind.config.js`) and UI primitives in `components/ui`
- Fonts via `next/font`: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (display) and [Inter](https://fonts.google.com/specimen/Inter) (text)
- [Firebase](https://firebase.google.com/): Authentication and Cloud Firestore
- [react-hook-form](https://react-hook-form.com/), [Radix UI Dialog](https://www.radix-ui.com/primitives/docs/components/dialog), [react-hot-toast](https://react-hot-toast.com/), Lucide icons via [react-icons](https://react-icons.github.io/react-icons/)

## Data model (Firestore)

```
users/{uid}                           name, applied[]
projects/{projectId}                  title, description, user_id, applicants[], created_at,
                                      role?, work_type? ('remote' | 'hybrid' | 'onsite'), skills[]?
projects/{projectId}/applicants/{uid} name, email, phone_number, linkedin, status ('pending' | 'accepted')
```

`role`, `work_type` and `skills` are optional, so posts created before they existed still render.

Profiles are public one at a time (project pages show the poster's name) but can't be listed, and they hold no email address. Profiles created before this change may still have an `email` field; remove it from existing documents in the Firebase console.

Recommended security rules are in [`firestore.rules`](./firestore.rules). They are **not** deployed automatically; paste them into the Firebase console (Firestore > Rules) or run `firebase deploy --only firestore:rules`.

## Getting started

Requires Node.js 20.9 or newer (22.18 or newer to run the unit tests).

```bash
git clone https://github.com/kalashjain1010/Colab.git
cd Colab
npm install
cp .env.example .env.local   # fill in your Firebase web app config
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Local development without a Firebase project

You can run everything against the Firebase Emulator Suite (requires Java 11+). Nothing touches a real project.

```bash
# .env.local
NEXT_PUBLIC_USE_FIREBASE_EMULATORS=true
NEXT_PUBLIC_FIREBASE_APIKEY=demo-key
NEXT_PUBLIC_FIREBASE_PROJECTID=demo-cre8team
NEXT_PUBLIC_FIREBASE_AUTHDOMAIN=localhost
```

```bash
npm run emulators   # Auth on :9095, Firestore on :8085, using firestore.rules
npm run seed        # in another terminal: 3 demo users and 7 projects
npm run dev
```

Log in with `demo@cre8team.dev` / `password123` (or `aisha@demo.cre8team.dev`, who owns projects with applicants).

### Environment variables

The Firebase values come from your web app config (Project settings > General > Your apps). They are public client-side values; access control is enforced by Firestore security rules.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_APIKEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTHDOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECTID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_STORAGEBUCKET` | `storageBucket` |
| `NEXT_PUBLIC_FIREBASE_MESSAGINGSEMDERID` | `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APPID` | `appId` |
| `NEXT_PUBLIC_FIREBASE_MEASURMENTID` | `measurementId` (optional) |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical and Open Graph URLs (defaults to `https://cre8-iota.vercel.app`) |
| `NEXT_PUBLIC_USE_FIREBASE_EMULATORS` | `true` to use the local emulators |

The Firebase variable names keep their original spelling so existing deployments keep working.

`npm run build` succeeds without these set (useful for CI); the project board then shows a "Backend not configured" message instead of crashing.

In Firebase Auth, enable the **Email/Password** sign-in provider.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit tests (Node's built-in test runner) |
| `npm run emulators` | Start the Auth + Firestore emulators |
| `npm run seed` | Seed the emulators with demo data |
