# Cre8Team

A hiring and collaboration platform: people post projects they need help with, others browse and apply, and the poster reviews applicants and marks the ones they're interested in.

**Live:** [cre8-iota.vercel.app](https://cre8-iota.vercel.app)

Built by [Kalash Jain](https://github.com/kalashjain1010) together with an international team of collaborators.

## Features

- Email/password sign up and login (Firebase Auth)
- Browse and search project posts
- Create a project post (logged-in users)
- Apply to a project with name, contact email, phone, and a profile link
- Dashboard of your own posts, with an applicant list per post
- Mark applicants as "Interested" to reveal their contact details

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/): Authentication and Cloud Firestore
- [Zustand](https://github.com/pmndrs/zustand) for modal state
- [react-hook-form](https://react-hook-form.com/) for forms
- [Radix UI Dialog](https://www.radix-ui.com/primitives/docs/components/dialog), [react-hot-toast](https://react-hot-toast.com/), [react-icons](https://react-icons.github.io/react-icons/)

## Data model (Firestore)

```
users/{uid}                          name, email, applied[]
projects/{projectId}                 title, description, user_id, applicants[], created_at
projects/{projectId}/applicants/{uid} name, email, phone_number, linkedin, status ('pending' | 'accepted')
```

Recommended security rules are in [`firestore.rules`](./firestore.rules). They are **not** deployed automatically; paste them into the Firebase console (Firestore > Rules) or run `firebase deploy --only firestore:rules`.

## Getting started

Requires Node.js 18.17 or newer.

```bash
git clone https://github.com/kalashjain1010/Colab.git
cd Colab
npm install
cp .env.example .env.local   # fill in your Firebase web app config
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

All values come from your Firebase web app config (Project settings > General > Your apps). They are public client-side values; access control is enforced by Firestore security rules.

| Variable | Firebase config field |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_APIKEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTHDOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECTID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_STORAGEBUCKET` | `storageBucket` |
| `NEXT_PUBLIC_FIREBASE_MESSAGINGSEMDERID` | `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APPID` | `appId` |
| `NEXT_PUBLIC_FIREBASE_MEASURMENTID` | `measurementId` (optional) |

The variable names keep their original spelling so existing deployments keep working.

`npm run build` succeeds without these set (useful for CI), but the app can't talk to Firebase until they are provided.

In Firebase Auth, enable the **Email/Password** sign-in provider.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
