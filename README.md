# MCP GitLab Server

## 🔧 Arhitectură Modernă

Aplicația este structurată modular, per funcționalitate:

```
src/
  features/
    issues/
    merge-requests/
    projects/
    members/
    events/
  core/
    container.ts
```

Fiecare modul are:
- `service.ts`: logica business validată cu Zod
- `handler.ts`: handler pentru server

## 🚀 Routing
Request-urile sunt rutate automat în `runServer()` prin importuri dinamice.

Exemplu:
```ts
if (path === "/issues/list") {
  const { handleListIssues } = await import("./features/issues");
  return handleListIssues(body);
}
```

## ✅ Testare
- Framework: `Vitest`
- Configurație: `vitest.config.ts`
- Exemplu test: `tests/issues.service.test.ts`

Rulare:
```bash
npx vitest run
```

## 📦 Instalare locală
```bash
npm install
npm run start
```

## 📁 Structura fișierelor
- `src/`: codul sursă principal
- `tests/`: teste unitare
- `.github/`: CI/CD workflows

## 🧱 Tehnologii
- TypeScript
- Zod (validare)
- Vitest (testare)

---
Modernizarea a fost realizată pentru a facilita scalabilitatea, testabilitatea și claritatea codului.# MCP GitLab Server

## 🔧 Arhitectură Modernă

Aplicația este structurată modular, per funcționalitate:

```
src/
  features/
    issues/
    merge-requests/
    projects/
    members/
    events/
  core/
    container.ts
```

Fiecare modul are:
- `service.ts`: logica business validată cu Zod
- `handler.ts`: handler pentru server

## 🚀 Routing
Request-urile sunt rutate automat în `runServer()` prin importuri dinamice.

Exemplu:
```ts
if (path === "/issues/list") {
  const { handleListIssues } = await import("./features/issues");
  return handleListIssues(body);
}
```

## ✅ Testare
- Framework: `Vitest`
- Configurație: `vitest.config.ts`
- Exemplu test: `tests/issues.service.test.ts`

Rulare:
```bash
npx vitest run
```

## 📦 Instalare locală
```bash
npm install
npm run start
```

## 📁 Structura fișierelor
- `src/`: codul sursă principal
- `tests/`: teste unitare
- `.github/`: CI/CD workflows

## 🧱 Tehnologii
- TypeScript
- Zod (validare)
- Vitest (testare)

---
Modernizarea a fost realizată pentru a facilita scalabilitatea, testabilitatea și claritatea codului.