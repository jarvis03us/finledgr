# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Aura** is an English learning mobile app built with React Native and Expo.

## Tech Stack

- **Framework:** React Native 0.81 + Expo SDK 54 (Managed Workflow, New Architecture enabled)
- **Styling:** NativeWind v5 (TailwindCSS 4 for React Native) via `className` props
- **Navigation:** Expo Router v6 (file-based routing, typed routes enabled)
- **Backend:** Supabase (auth + database), client in `lib/supabase.ts`
- **Language:** TypeScript (strict mode)
- **Experiments:** React Compiler enabled — avoid manual `useMemo`/`useCallback` unless profiling demands it

## Commands

- `npx expo start` — Start Metro bundler
- `npx expo start -c` — Start with cache cleared (use when NativeWind styles are stale)
- `npm run lint` — ESLint via `expo lint`
- `npx expo prebuild --clean` — Regenerate native `/android` and `/ios` directories
- `npx expo run:android` — Build and run locally (requires Android Studio)
- `npx expo install <package>` — Install native modules (ensures SDK compatibility)
- `npm install <package>` — Pure JS/TS packages only

iOS simulation is not available on Windows. Use Expo Go on a physical device or EAS cloud builds.

## Architecture

### Auth Flow

The root layout (`app/_layout.tsx`) owns Supabase session state. It calls `getSession()` on mount and subscribes to `onAuthStateChange`. A redirect effect watches `[session, segments]`:

- No session and outside `(auth)` group → redirect to `/(auth)/sign-in`
- Active session and inside `(auth)` group → redirect to `/(tabs)`

All protected screens go under `app/(tabs)/`. All unauthenticated screens go under `app/(auth)/`.

### Supabase Client

Singleton in `lib/supabase.ts`, configured with `AsyncStorage` for session persistence. Always import from `@/lib/supabase` — do not create additional clients.

### Environment Variables

Requires a `.env` or `.env.local` at project root:

```
EXPO_PUBLIC_SUPABASE_URL=<url>
EXPO_PUBLIC_SUPABASE_ANON_KEY=<key>
```

The client uses non-null assertions on these — the app crashes without them.

### Styling System

NativeWind v5 with Tailwind CSS 4. The pipeline is: `global.css` → `postcss.config.mjs` (uses `@tailwindcss/postcss`) → `metro.config.js` (wraps config with `withNativewind`).

`global.css` defines the design system:

- **Custom theme colors:** `background`, `foreground`, `primary`, `accent`, `muted`, `card`, `border`, `success`, `destructive`, `subscription`
- **Font families:** `font-sans` (Poppins Regular), `font-sans-light`, `font-sans-medium`, `font-sans-semibold`, `font-sans-bold`, `font-sans-extrabold`
- **Component classes:** Prefixed groups like `auth-*`, `home-*`, `sub-*`, `modal-*`, `tabs-*` in `@layer components`

Use `className` exclusively. Avoid `StyleSheet.create` unless needed for animations or dynamic values NativeWind cannot handle.

### SVG Support

`metro.config.js` integrates `react-native-svg-transformer` so `.svg` files import as React components.

## Coding Guidelines

- Use NativeWind `className` for all styling — leverage existing component classes from `global.css` before creating new ones
- Functional components with hooks only, keep them small and composable
- Local state for UI toggles; Context API or Zustand for global state (no Redux)
- Design aesthetic: warm palette (cream background `#fff9e3`, green primary `#00d09e`, orange accent `#ea7a53`), Poppins typography throughout

Codex will review your code.
