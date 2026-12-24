# Holla AI Mobile — Application Architecture

## Repository and runtime boundaries

The mobile repository communicates only with the deployed Next.js backend. Firebase Authentication runs in mobile and Next.js verifies Firebase ID tokens. Neon PostgreSQL and backend secrets stay server-side.

```text
React Native/Expo
  -> Firebase Auth (ID token)
  -> Existing Next.js API routes
  -> Firebase Admin verification + internal user lookup
  -> Neon/PostgreSQL through Drizzle
```

## Expo Router structure

Routes should remain thin and live in `src/app/`. Shared logic should live outside route files:

```text
src/app/
  (auth)/...
  (onboarding)/...
  (tabs)/...
  +not-found.tsx
src/components/
src/features/<feature>/
src/services/
src/hooks/
src/stores/
src/theme/
src/types/
```

Route groups and exact names will be finalized during implementation to match Expo Router conventions and authenticated-flow behavior.

## Authentication

- Firebase Client SDK owns sign-in and token refresh.
- Persistent mobile sessions should use Firebase-supported persistence appropriate to React Native; sensitive or custom session material must use SecureStore.
- API requests obtain a fresh Firebase ID token and attach `Authorization: Bearer <token>`.
- 401 responses should clear/refresh auth state according to a centralized policy and send the user to authentication only when appropriate.
- Do not store backend/service credentials in SecureStore or source code.

The backend auth/session route is outside the normal Bearer-protected route pattern and requires separate review before use.

## Server state

- TanStack Query for API reads/mutations, cache keys, retries, and invalidation.
- Axios or Fetch behind a typed API client.
- One base URL from environment configuration.
- Firebase token injection centralized in the API client.
- Typed request/response models and runtime-safe handling for API shape changes.

## Local state

- Zustand only for genuinely global/client state, such as auth shell state or transient UI state.
- SecureStore for sensitive custom mobile-only values.
- AsyncStorage is suitable for non-sensitive preferences/cached UI state, but not secrets.
- TanStack Query remains the source for server state.

## Navigation

- Expo Router root layout.
- Authenticated/unauthenticated route protection.
- Tabs for Home, Chats, Coach/Learn, Progress, Profile when included in the approved scope.
- Stack/modals/sheets for threads and focused flows.
- Deep-link and cold-start behavior considered during authenticated shell work.

## Error and loading policy

- Route-level and component-level skeleton/loading states.
- Inline mutation errors plus accessible, retryable global/API errors.
- Empty states with clear next action.
- Offline/network state should not be silently represented as success.
- Avoid broad catches or success-shaped fallbacks.

## Security

- Public Firebase web configuration may be bundled if Firebase uses it as intended.
- Never bundle Firebase Admin private keys or backend credentials.
- Validate redirect/base URL configuration.
- Apply certificate/network best practices supported by Expo.
- Review logs and analytics for PII and secrets.

## Backend API integration principle

Inspect route contracts before adding mobile services. APIs are not assumed to match current UI names or web payloads. Prefer endpoint reuse; backend changes require explicit scope and must not silently alter existing web behavior.

