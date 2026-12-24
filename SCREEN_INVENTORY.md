# Holla AI Mobile — Screen Inventory

The 30 Stitch directories are listed below. Mobile route names and API dependencies are proposed mappings and require design/API verification before implementation. HTML/CSS is reference-only.

| Stitch | Mobile screen/flow | Proposed route | Backend dependencies |
|---|---|---|---|
| 1. Hook | Welcome/hook | `(auth)/welcome` | None |
| 2. Sign In | Sign in | `(auth)/sign-in` | Firebase Auth; `/api/auth/session` confirm |
| 3. Why It Works | Education carousel | `(auth)/why-it-works` | None |
| 4–8. Questions 1–5 | Onboarding quiz 5 steps | `(onboarding)/questions/[step]` | `/api/onboarding` (confirm final payload) |
| 9. Ready | Onboarding complete | `(onboarding)/ready` | `/api/onboarding` or existing onboarding state |
| 10. Home | Home dashboard | `(tabs)/home` | `/api/user/me`; possibly threads/profile/insights |
| 11. Chats | Thread list | `(tabs)/chats` | `GET /api/threads` |
| 12. Coach | Coach landing/tools | `(tabs)/coach` | Routes depend on selected tools; `/api/profile/insights`, learning routes |
| 13. Progress | Progress dashboard | `(tabs)/progress` | `/api/profile/insights` (confirm metrics) |
| 14. Profile | Profile/settings | `(tabs)/profile` | `/api/user/me`; Stripe cancel/checkout |
| 15. Chat Thread | Thread conversation | `(stack)/threads/[id]` | `GET/PATCH /api/threads/[threadId]`; send/messages |
| 16. New Chat Bottom Sheet | Create thread | modal/sheet | `POST /api/threads` |
| 17. Suggestions Expanded | Expanded chat suggestions | thread modal/panel | Thread/send or beta reply (confirm) |
| 18. Chat Loading | Conversation loading state | thread state | Thread APIs |
| 19. Draft Check | Draft feedback | thread modal/panel | `/api/threads/[threadId]/draft-feedback` |
| 20. Sent Moment | Sent confirmation | thread flow state | send/messages APIs |
| 21. Insight Mini Chat | Insight mini-chat | overlay/modal | `/api/beta/insight` or `/api/beta/reply` (confirm) |
| 22. Screenshot Upload | Upload screenshot/import entry | modal/stack flow | No matching route confirmed |
| 23. Import Preview | Screenshot/import preview | modal/stack flow | No matching route confirmed |
| 24. Opener Target State | Opener/target practice state | coach/practice | `/api/learning/practice` or thread APIs (confirm) |
| 25. Catch Up Prompt | Conversation catch-up prompt | coach/thread surface | `/api/beta/reply`, thread APIs (confirm) |
| 26. Practice Session | Practice session | `(stack)/practice/[id]` | `/api/learning/practice` |
| 27. Quick Read Quiz | Quick-read quiz | `(stack)/quiz/[id]` | `/api/learning/quiz` |
| 28. Coach Q&A | Coach question/answer | `(stack)/coach/qa` | `/api/learning/qna` |
| 29. Out of Credits | Credit exhaustion/paywall | modal/stack | `/api/user/me`; `/api/stripe/create-checkout-session` |
| 30. Plans/Upgrade | Plans and upgrade | `(stack)/plans` | `/api/stripe/create-checkout-session`; cancel route for management |

## Mapping status

- **Confirmed backend candidate:** route exists, but payload/UI fit must be verified.
- **Needs route confirmation:** no clearly corresponding route identified or route semantics unclear.
- **No route confirmed:** screenshot/upload/import flows and possibly some coach states require backend discovery or explicitly approved backend work.

## Initial implementation priority (proposed)

1. Foundation/auth shell and design primitives.
2. Hook/sign-in/onboarding.
3. Home/chats/thread core.
4. Coach/learning/progress/profile.
5. Upload/import/beta experiences, billing, and polish based on route availability.

