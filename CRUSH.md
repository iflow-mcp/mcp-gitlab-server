CRUSH

Build/lint/test
- Install: npm ci
- Typecheck: npx tsc -p .
- Build: npm run build
- Dev (ESM ts-node): npm run dev
- Start (built dist): npm start
- Tests: none configured; npm test exits 1. To add tests, install a runner (e.g., vitest or jest). Run a single test via your runner (e.g., vitest path/to/test.ts -t "name"). Until then, rely on TypeScript typecheck.

Code style
- Imports: ESM only (package.json type: module; tsconfig NodeNext). Use explicit .js extensions when importing built files from dist; use relative path imports within src.
- Formatting: 2 spaces; keep existing semicolon usage; lines <= 100 chars; no comments unless explicitly requested.
- Types: strict true; prefer explicit types for public APIs; use unknown over any and narrow with predicates; validate inputs with zod; derive JSON Schema via zod-to-json-schema where needed.
- Naming: camelCase for variables/functions; PascalCase for types/interfaces; UPPER_SNAKE for env vars.
- Errors: do not swallow; throw Error with clear message or return structured MCP errors; never log secrets/tokens; wrap external calls in try/catch and surface actionable messages.
- API/SDK boundaries: Centralize GitLab calls in src/gitlab-api.ts; transports in src/transport.ts; formatting in src/formatters.ts; schemas in src/schemas.ts; helpers in src/utils.ts; entry in src/index.ts.
- Env/config: Read via process.env with safe defaults; support read-only mode (GITLAB_READ_ONLY_MODE) and USE_SSE consistently.
- Security: never commit or print access tokens; avoid logging request headers/bodies containing tokens.

Agent notes
- Prefer path/glob + grep tools to locate symbols; run typecheck before running app.
- Before committing, run build to ensure dist is fresh if publishing.

Cursor/Copilot rules
- No .cursor or Copilot rules found.

Local conventions
- No linter configured; do not add eslint/prettier without approval. Use tsconfig strict for correctness.