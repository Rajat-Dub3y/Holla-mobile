# CLAUDE.md — Holla Mobile Repository Guidance

## Project intent

Build a production-quality separate Expo/React Native mobile client for Holla AI. The existing Next.js repository is the backend and must not be rebuilt or moved into this repository.

## Required workflow

- Inspect and reuse existing backend routes.
- Do not implement application code before user approval of the phased plan.
- Make precise, maintainable changes.
- Preserve existing behavior and unrelated user changes.
- After each milestone: run TypeScript checks, available tests/lint, fix errors, update `DEVELOPMENT_PROGRESS.md`, and summarize files changed.

## Expo/React Native rules

- Use Expo Router for navigation.
- Recreate Stitch designs with native React Native components; do not port HTML/CSS.
- Use Expo-compatible APIs and SDK-compatible package versions.
- Follow Expo's managed native-directory policy; do not manually create/edit `ios/` or `android/`.
- Use SecureStore for sensitive local storage.
- Treat Expo SDK 58 APIs as potentially changed from training knowledge; consult local/CLI docs before Expo API implementation.

## Architecture

- Keep route files thin.
- Put API integration in typed services/modules.
- TanStack Query owns server state.
- Zustand is for appropriate global client state only.
- Centralize Firebase bearer-token injection.
- Never expose backend secrets in mobile source/configuration.

## Backend

- Existing Next.js APIs remain authoritative.
- Inspect route implementation and web callers before service/type creation.
- Do not assume Stitch labels correspond to endpoint names or payloads.
- Do not silently change backend architecture or remove working functionality.

## Code style

- TypeScript throughout.
- Reusable theme/components over repeated inline styling.
- Loading, empty, error, and retry states.
- Accessible labels, touch targets, and text behavior.
- Avoid broad catch blocks and success-shaped fallbacks.

## Planning docs

Keep these documents current:

- `PROJECT_OVERVIEW.md`
- `APP_ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `API_DOCUMENTATION.md`
- `SCREEN_INVENTORY.md`
- `DEVELOPMENT_PROGRESS.md`
- `CLAUDE.md`

