# NeuroTransform Pro

NeuroTransform Pro is a wellness web app that brings guided mental and physical practices into one place: meditation, binaural audio, light sessions, CBT worksheets, EFT tapping, calisthenics, tai chi, and an AI companion named Shannon.

It is built with React, TypeScript, and Vite, with Supabase for accounts, data, and AI functions.

> **Project status: prototype.** The guided practices and audio tools work today. Wearable, EEG, and community features run on simulated or sample data. See [Features](#features) for which is which.

## Contents

- [Features](#features)
- [Safety](#safety)
- [Getting started](#getting-started)
- [Supabase backend](#supabase-backend)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Roadmap](#roadmap)

## Features

### Guided practices and tools

These run entirely in the browser, with no account needed. Entries and progress in these modules are not saved yet, so they reset when you leave the module.

| Module | What it does |
| --- | --- |
| Step-by-Step Guide | Walks through a seven-step, 45-minute session and tracks completed steps |
| Meditation | Five-stage guide from preparation to integration |
| Binaural Beats | Eight audio presets generated live, with volume and a session timer |
| Frequency Healing | Nine pure tones from 174 Hz to 963 Hz |
| Light Therapy | Four on-screen color sessions with adjustable intensity and a 5 to 60 minute timer |
| Subliminal | Four programs that pair a quiet tone with on-screen affirmations |
| EFT Tapping | Four timed sessions across nine tapping points |
| CBT | Seven-step thought worksheet |
| Shadow Work | Four-phase reflection guide |
| Calisthenics | Beginner, intermediate, and advanced interval workouts |
| Tai Chi | Morning, midday, and evening sequences with breathing cues |
| Weekly Scheduler | Preset seven-day plan with session check-off |

### Account and AI features

These need a configured [Supabase backend](#supabase-backend).

| Feature | What it does |
| --- | --- |
| Accounts | Email sign-up, sign-in, and password reset |
| Profile | Display name, bio, time zone, and notification preferences, plus level, XP, and streaks |
| Shannon | AI companion chat with message history, for signed-in users |
| AI Protocol Optimizer | Generates a written protocol from the goals you select |

### Demo data

These screens show the intended experience but are not connected to real sources.

| Module | Current behavior |
| --- | --- |
| Biometric Integration | Apple Watch and Oura connections are simulated, and the readings are generated |
| Neurofeedback | Brainwave values are randomly generated, not read from an EEG device |
| Community | Sample posts and challenges; new posts and likes last only until you leave the screen |
| Progress Dashboard | Sessions, streak, and level come from your account; charts, biometrics, and certification progress are sample values |

## Safety

**Photosensitivity warning:** the Gamma Wave Entrainment session in Light Therapy flashes the screen rapidly. Do not use it if you or anyone nearby has epilepsy or is sensitive to flashing light.

NeuroTransform Pro is for general wellness and education. It is not a medical device, and it does not diagnose, treat, or replace care from a qualified professional. Descriptions of frequencies, light, and other practices in the app are not medical claims. Start audio at a low volume, and stop any practice that causes discomfort.

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Run locally

```bash
git clone https://github.com/SteveKravchenko/NeuroTransform-Pro.git
cd NeuroTransform-Pro
npm ci
npm run dev
```

Open <http://localhost:8080>.

Use headphones for Binaural Beats, because each ear receives a different tone. The Bluetooth buttons need a browser that supports Web Bluetooth, such as Chrome or Edge.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 8080 |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Create a build in development mode |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

`npm run build` does not check types. To do that, run `npx tsc -p tsconfig.app.json --noEmit`.

### Deploy

The build output in `dist/` is a static site that any static host can serve. Configure the host to return `index.html` for unknown paths so client-side routing works.

## Supabase backend

The Supabase URL and publishable key are set in [`src/lib/supabase.ts`](src/lib/supabase.ts). To use your own project, replace both values there. Never put a secret or `service_role` key in this file, because everything in it is sent to the browser.

The database schema and Edge Functions are not in this repository, so a new Supabase project needs the following.

### Tables

| Table | Columns the app uses |
| --- | --- |
| `user_profiles` | `user_id`, `display_name`, `avatar_url`, `bio`, `timezone`, `theme_preference`, `notification_preferences`, `onboarding_completed` |
| `user_progress` | `user_id`, `total_sessions`, `total_minutes`, `current_streak`, `longest_streak`, `level`, `experience_points`, `achievements`, `goals` |
| `session_history` | `user_id`, `created_at` |
| `companion_chat_history` | `id`, `user_id`, `message`, `is_ai`, `created_at` |

- Turn on Row Level Security for every table, and limit each user to their own rows.
- Create the `user_profiles` and `user_progress` rows when a user signs up, for example with a database trigger. The app reads these rows but does not create them. The display name is passed in the sign-up metadata as `display_name`.

### Edge Functions

| Function | Request body | Response |
| --- | --- | --- |
| `ai-companion` | `message`, `userId` | `message` |
| `ai-protocol-optimizer` | `goals`, `biometricData`, `userProfile`, `currentPhase` | `protocol` |

- `ai-companion` must save both sides of the conversation to `companion_chat_history`, because the app only reads from that table.
- Identify the user from the verified auth token, not from the `userId` in the request body.
- Keep AI provider keys in Supabase secrets.

### Auth

Add your app's URL to the allowed redirect URLs in Supabase. Password reset links return to the site root.

## Tech stack

| Area | Tools |
| --- | --- |
| App | React 18, TypeScript, Vite 5, React Router |
| Interface | Tailwind CSS, shadcn/ui, Radix UI, Lucide icons |
| Charts | Recharts |
| Backend | Supabase Auth, Postgres, and Edge Functions |
| Audio and devices | Web Audio API, Web Bluetooth API |

## Project structure

```text
src/
├── components/
│   ├── auth/         Sign-in, sign-up, and password forms
│   ├── chat/         Shannon, the AI companion
│   ├── profile/      Profile stats and settings
│   ├── ui/           shadcn/ui components
│   ├── AppLayout.tsx Main layout and module navigation
│   └── *.tsx         One component per wellness module
├── contexts/         Auth and app state
├── hooks/            Shared hooks
├── lib/              Supabase client and utilities
├── pages/            Routes
└── App.tsx           Providers and routing
```

To add a module, create a component in `src/components/` and add it to the `MODALITIES` list in [`src/components/AppLayout.tsx`](src/components/AppLayout.tsx).

## Roadmap

Gaps between the current prototype and a complete app:

- Save completed sessions so progress, streaks, and charts reflect real activity
- Connect real wearable and EEG data
- Store community posts, likes, and challenges in Supabase
- Add the database schema and Edge Functions to this repository
- Add automated tests
