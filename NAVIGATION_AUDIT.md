# Expo Router Navigation Audit

## Current structure

- Root [src/app/_layout.tsx](/D:/Projects/holla-mobile/src/app/_layout.tsx) chooses auth, onboarding, or app route groups.
- [src/app/(app)/_layout.tsx](/D:/Projects/holla-mobile/src/app/(app)/_layout.tsx) declares five NativeTabs triggers: Home, Chats, Coach, Progress, and Profile.
- Secondary routes under `src/app/(app)/` include practice, quiz, Q&A, plans, import, and `[threadId]`.

## Finding

The secondary routes are not declared as tab triggers. They are not currently implemented as `Tabs.Protected` or `NativeTabs.Protected` tabs. NativeTabs should only display explicitly declared triggers, while navigation push/route behavior for non-trigger routes needs native-runtime verification.

There is not enough evidence to claim they are correctly nested above the tabs or that they are accessible in every platform. A potentially disruptive restructure is therefore not made in this pass.

## Recommended architecture

After native runtime verification, prefer a root Stack that contains:

1. Auth and onboarding protected groups.
2. An authenticated `(tabs)` route group containing only the five tab triggers.
3. Secondary authenticated Stack screens for thread detail, import, practice, quiz, Q&A, and plans.

This can preserve URLs and API behavior while making back-stack ownership explicit. It requires updating links and route groups and should be tested on iOS/Android before adoption.

## Device verification required

- Confirm secondary routes are accessible and not unexpectedly omitted or promoted to tabs.
- Confirm back navigation, headers, and tab bar behavior.
- Confirm thread/import/plans deep links and cold starts.
- Confirm native tab bar appearance and safe areas.

