# Holla AI Mobile — Project Overview

## Purpose

Holla AI is an existing dating-assistant web application. This repository is to become a separate React Native mobile client for that product. The Next.js application in `Rajat-Dub3y/Holla` remains the backend and source of truth for business logic and Neon/PostgreSQL data access.

## Confirmed sources inspected

- Design export: `C:\Users\rajat\Downloads\stitch_holla_dating_coach_app.zip`
- Extracted design set: `D:\Projects\stitch-inspection\stitch_holla_dating_coach_app`
- 30 screen folders, each containing `code.html` and `screen.png`
- Backend inspection clone: `D:\Projects\Holla-inspection`
- Backend repository: https://github.com/Rajat-Dub3y/Holla

## Technology baseline

- React Native 0.88.2 / React 19.3
- Expo SDK 58 / Expo Router
- TypeScript
- Firebase Authentication
- TanStack Query
- Zustand
- Expo SecureStore
- Existing Next.js API routes as the mobile backend
- Neon PostgreSQL remains in the Next.js/backend environment

This repository is already a separate Expo project and is not inside the Next.js repository. It currently appears to be a starter/partially customized Expo app rather than a Holla implementation. Existing changes must be preserved and reviewed before implementation.

## Non-negotiable boundaries

1. Do not rebuild Next.js business logic or direct Neon access in mobile.
2. Reuse existing API endpoints when they satisfy mobile needs.
3. Authenticate mobile calls with Firebase ID tokens using `Authorization: Bearer <token>`.
4. Never place Firebase Admin credentials, Stripe secrets, database URLs, AI keys, or other backend secrets in mobile configuration.
5. Treat Stitch screens as primary visual references, not HTML/CSS to port directly.
6. Implement native React Native components and mobile navigation patterns.
7. No 30-screen implementation in the initial build pass.

## Current repository observations

- Expo Router entry point: `src/app/index.tsx`
- Root layout: `src/app/_layout.tsx`
- Existing dependencies include TanStack Query, Firebase, SecureStore, Zustand, and React Hook Form.
- Git has pre-existing modifications to `app.json`, `package.json`, and `package-lock.json`; implementation must not overwrite unrelated work.

## Target outcomes

The mobile application should provide onboarding, Firebase sign-in, user home, chat/thread workflows, coach and learning surfaces, progress/profile, billing/plan entry points, and mobile-native handling of loading, error, empty, and offline states. Exact first-release scope is to be confirmed in the approved phased plan.

