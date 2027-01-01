# Contributing to Project Layman

## Setup

Use Node.js 18 or later and Git.

```bash
git clone https://github.com/saiyameh/project-layman.git
cd project-layman
npm ci --include=dev
npm run build
npm link   # makes `layman` available globally from your local source
```

## Development

- `npm run dev` — run directly with tsx (no build step needed)
- `npm run build` — compile TypeScript to `dist/`
- `npm test` — build, then run the test suite
- `layman --doctor` — verify your environment is set up correctly

Read [agent rules](../references/AGENTS.md) before changing workflow logic.
Read [design](../references/DESIGN.md) before changing stages or CLI behavior.

## Submitting changes

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Make changes, then build and test: `npm run build && npm test`
4. Push and open a PR against `master`

## Code conventions

- TypeScript strict mode throughout
- No comments unless the *why* is non-obvious
- User-facing explanations use short, clear sentences: result first, then the
  reason and next action. Do not add `UGH.`, uppercase emphasis, or emojis.
  Keep commands, paths, and errors exact, and explain Git terms when first
  needed. See `src/ui/caveman.ts` for the full explanation rules.
- All `@clack/prompts` calls must be wrapped with `p.isCancel` guards
- No `process.exit` outside of `src/index.ts` and explicit error paths

## Project structure

```
src/
├── index.ts          CLI entry + flag parsing
├── config.ts         Setup wizard, config file, cache, history
├── github.ts         GitHub API (search, fork, clone, star)
├── doctor.ts         --doctor diagnostics
├── workspace.ts      Editor detection + opener
├── auth/             Provider sign-in (OpenAI OAuth)
├── contribute/       --contribute flow (13 modules)
├── describers/       Repo description pipeline (script + LLM)
└── ui/               Prompts, display helpers, explanation rules
```
