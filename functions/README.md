# functions

Reserved workspace for Firebase Cloud Functions — not implemented yet. This
exists so `apps/web` can be built against the monorepo shape from day one,
per the [architecture spec](../docs/) §1.

## When this gets built out

The first two handlers should validate against the schemas already shared
with the frontend in `@succor/content-schema`, so the contact form and the
newsletter form never drift between what the browser sends and what the
function accepts:

- `src/http/submitContactForm.ts` — validates against `contactSubmissionSchema`
- `src/http/subscribeNewsletter.ts` — validates against `newsletterSubscriptionSchema`

## Setup, once real

```
pnpm add firebase-functions firebase-admin
pnpm add -D firebase-functions-test
```

Then wire `firebase.json` at the repo root to point this workspace's build
output at the `functions` deploy target, alongside the `hosting` target that
already serves `apps/web`'s build.
