AGENTS

Build/lint/test
- Install: npm ci
- Build: npm run build
- Dev: npm run dev (ts-node ESM)
- Start: npm start
- Tests: none yet; npm test exits 1. To add and run a single test, use your chosen runner (e.g., vitest/jest). Until then, rely on TypeScript typecheck via tsc -p .
- Lint: no linter configured. Use tsconfig strict for correctness; do not introduce eslint/prettier without approval.

Code style
- Imports: ESM only (package.json type: module; tsconfig NodeNext). Use explicit file extensions for built JS if importing runtime files; prefer path imports within src using relative paths.
- Formatting: 2 spaces, semicolons optional but keep existing style (no comments). Keep lines <= 100 chars.
- Types: strict true; prefer explicit types for public APIs; use zod for runtime validation and zod-to-json-schema when shaping schemas. Use unknown over any; narrow with predicates.
- Naming: camelCase for variables/functions, PascalCase for types/interfaces, UPPER_SNAKE for env vars.
- Errors: never swallow; return structured MCP errors or throw Error with clear message. Do not log secrets; do not print tokens. Wrap external calls with try/catch and surface meaningful messages.
- API/SDK: Use @modelcontextprotocol/sdk types. Centralize GitLab calls in src/gitlab-api.ts; keep transport concerns in src/transport.ts; format outputs via src/formatters.ts; schemas in src/schemas.ts; helpers in src/utils.ts; entry in src/index.ts.
- Env/config: Read via process.env; document required vars; default safely. Support read-only mode and USE_SSE flags consistently.
- Commits/PRs: small, scoped; include why in message; run build before committing generated dist.
- Security: never commit secrets; avoid logging headers/bodies with tokens.

Cursor/Copilot rules
- No .cursor or Copilot rules present.
