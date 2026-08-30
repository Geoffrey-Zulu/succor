# Succor Innovations — web monorepo

A pnpm-workspace React SPA for Succor Innovations, built to the
[architecture spec](docs/) drawn up before implementation. Brand rules live
in [docs/brand-guidelines.md](docs/brand-guidelines.md).

## Workspace layout

```
apps/web/               React SPA (Vite + TypeScript)
packages/ui/             "Blueprint" design-system components + tokens
packages/content-schema/ Shared Zod schemas / TS types (forms, content)
packages/config/         Shared tsconfig + eslint presets
functions/                Firebase Cloud Functions — scaffolded, not built yet
docs/                     Brand guidelines + archived logo directions
```

## Getting started

```
pnpm install
pnpm dev            # starts apps/web on http://localhost:5173
```

## Scripts (run from the repo root)

```
pnpm build          # builds every workspace that has a build script
pnpm test           # unit/integration tests (Vitest) across workspaces
pnpm --filter @succor/web test:e2e   # Playwright — requires `npx playwright install` first
pnpm lint
pnpm typecheck
```

## Notes

- No backend exists yet. The contact and newsletter forms validate against
  schemas in `packages/content-schema` and simulate a submit — see
  `functions/README.md` for the plan.
- Real photography for the hero, work and team sections is still a
  placeholder — tracked as content debt, not a blocker.
