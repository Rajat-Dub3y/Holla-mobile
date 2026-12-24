# Holla AI Mobile — API Documentation

## Authentication convention

Backend `lib/auth.ts` documents `Authorization: Bearer <Firebase ID token>`. Protected routes resolve Firebase UID to an internal users row and operate on that internal UUID.

The mobile API client must refresh/get the current Firebase ID token and attach it to authenticated requests. Backend session creation should be investigated separately before relying on it.

## Confirmed routes

| Route | Method(s) | Auth/use |
|---|---|---|
| `/api/auth/session` | POST | Session-oriented route; payload/behavior requires detailed inspection |
| `/api/user/me` | GET | Protected current user/persona/credit balance |
| `/api/onboarding` | POST | Protected onboarding persistence |
| `/api/threads` | GET, POST | Protected thread list/create |
| `/api/threads/[threadId]` | GET, PATCH | Protected thread detail/status update |
| `/api/threads/[threadId]/messages` | POST | Protected message creation flow |
| `/api/threads/[threadId]/send` | POST | Protected send flow |
| `/api/threads/[threadId]/draft-feedback` | POST | Protected draft feedback |
| `/api/learning/quiz` | GET, POST | Protected quiz retrieval/submission |
| `/api/learning/practice` | POST | Protected practice |
| `/api/learning/qna` | POST | Protected learning Q&A |
| `/api/profile/insights` | GET | Protected profile insights |
| `/api/beta/reply` | POST | Protected/route-specific logic requiring payload review |
| `/api/beta/insight` | POST | Route-specific beta logic |
| `/api/beta/feedback` | POST | Beta feedback |
| `/api/stripe/create-checkout-session` | POST | Protected checkout creation |
| `/api/stripe/cancel` | POST | Protected cancellation |
| `/api/stripe/webhook` | POST | Stripe server webhook; not a normal mobile authenticated API |

## Route contract caveat

This inventory identifies routes and methods, not complete schemas. Mobile integration must be based on reading each route implementation and, where possible, web caller usage and tests. The following should be documented before implementation:

- exact request and response JSON
- validation/error status conventions
- pagination/cursor conventions
- side effects and idempotency
- expected credit/subscription behavior
- which routes support CORS for mobile if mobile calls are cross-origin
- whether `create-checkout-session` is usable from mobile or requires a mobile-specific payment/redirect flow

## Existing web API client pattern

`lib/api-client.ts` in the backend attaches Firebase ID tokens from the current Firebase user. Mobile should implement an equivalent centralized bearer-token interceptor/client rather than duplicating auth logic in screens.

## Proposed mobile service modules

- `auth`
- `user`
- `onboarding`
- `threads`
- `learning`
- `profile`
- `billing`

## Environment

- Mobile API base URL should be runtime-configured and not use backend secrets.
- Distinguish development/staging/production endpoints.
- Avoid committing deployment credentials or private Firebase Admin values.

## Integration gaps to resolve

- Firebase React Native persistence and SecureStore integration.
- Mobile-safe Stripe checkout/result handling.
- Backend CORS/origin policy and mobile fetch behavior.
- Image/file upload routes for screenshot/import flows; none identified in the initial route inventory.
- Missing routes for features represented by Stitch screens must be confirmed rather than invented.

