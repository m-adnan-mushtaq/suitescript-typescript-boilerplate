# ns-boilerplate

A modern **SuiteScript 2.1 + TypeScript** boilerplate for NetSuite account customizations (SDF).

Write SuiteScript with full **TypeScript IntelliSense**, path aliases, unit tests, lint/format, and a build that emits the `define([...])` AMD modules NetSuite runs directly.

## Features

- **TypeScript** with strict typing and full `N/*` module IntelliSense via `@hitc/netsuite-types`.
- **Typed entry points** — `EntryPoints.UserEvent.beforeSubmitContext`, etc. give fully-typed `context` objects.
- **Path aliases** (`@Helpers/*`) resolved at build time to relative File Cabinet paths.
- **AMD output** — source uses modern ESM syntax; `tsc` compiles it to SuiteScript-compatible `define([...])`.
- **Unit tests** — Jest + `ts-jest` + Oracle's official `@oracle/suitecloud-unit-testing` (auto-mocks every `N/*` module).
- **Lint + format** — `oxlint` + `oxfmt` (Rust, Prettier-compatible).
- **One-command deploy** — build → `dist/` → `dist.zip` → `suitecloud project:deploy`.

## Prerequisites

- Node.js **18+** (developed on Node 22)
- A NetSuite account with **SuiteCloud Development Framework (SDF)** enabled and a developer role

## Getting started

```bash
npm install
npm run build     # emits a SuiteScript-ready dist/ folder
npm test          # runs unit tests
```

To point at your NetSuite account:

```bash
suitecloud account:setup
npm run deploy
```

## Project structure

```
src/
├── manifest.xml                              # SDF manifest (project name)
├── deploy.xml                                # SDF deploy paths
└── FileCabinet/SuiteScripts/
    ├── Common/libs/                          # shared custom modules
    │   └── ns_helper.ts
    └── Customizations/                       # entry-point scripts
        └── ns_userevent_ss2.ts
```

`tsc` compiles `src/**/*.ts` → `dist/`, then non-TS assets (XML, Objects, etc.) are copied over and `@Helpers/*` imports are rewritten to relative paths. `dist/` is what `suitecloud project:deploy` ships.

## Scripts

| Command | Description |
|---|---|
| `npm run build` | Clean + compile + resolve aliases + copy assets → `dist/` |
| `npm run build:zip` | `build` + create `dist.zip` |
| `npm run watch` | Recompile `.ts` on change |
| `npm run typecheck` | Type-check only, no emit |
| `npm test` | Run Jest unit tests |
| `npm run lint` / `lint:fix` | `oxlint` on `src` + `__tests__` |
| `npm run format` / `format:check` | `oxfmt` on `src` + `__tests__` |
| `npm run deploy` / `deploy:dry` | Build then `suitecloud project:deploy` |

## Writing scripts

Entry points use **named exports** (SuiteScript loads `beforeSubmit`, `afterSubmit`, etc. directly from the module):

```ts
/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */

import type { EntryPoints } from 'N/types';
import * as log from 'N/log';
import { sayHello } from '@Helpers/ns_helper';

export function beforeSubmit(context: EntryPoints.UserEvent.beforeSubmitContext): void {
  log.debug({ title: 'beforeSubmit', details: sayHello() });
}
```

> ⚠️ Keep a **blank line** between the `@NApiVersion`/`@NScriptType` header and the first `import`. The header comment is read by NetSuite at runtime and must survive compilation — the blank line detaches it from the (type-elided) import statement.

Shared modules declare `@NModuleScope` instead of `@NScriptType`:

```ts
/**
 * @NApiVersion 2.1
 * @NModuleScope SameAccount
 */

export function sayHello(name?: string): string {
  return `Hello ${name ?? 'World'}!`;
}
```

### Path aliases

Add or edit aliases in two places (keep them in sync):

1. `tsconfig.json` → `compilerOptions.paths`
2. `scripts/resolve-aliases.mjs` → the `ALIASES` map

The default maps `@Helpers/*` → `FileCabinet/SuiteScripts/Common/libs/*`.

### Unit tests

```ts
import * as log from 'N/log';
import { beforeSubmit } from '../src/FileCabinet/SuiteScripts/Customizations/ns_userevent_ss2';

jest.mock('N/log'); // Oracle's SDK stubs every N/* module

it('logs on submit', () => {
  beforeSubmit({ /* mock context */ } as any);
  expect(log.debug).toHaveBeenCalled();
});
```

`jest.mock('N/record')`, `jest.mock('N/search')`, etc. all work out of the box.

## How the build works

| Concern | Mechanism |
|---|---|
| `N/*` stays external | `tsc` leaves `N/*` imports untouched (they resolve to `.d.ts` in `node_modules`); NetSuite resolves them at runtime |
| `@Helpers/*` → relative path | `scripts/resolve-aliases.mjs` rewrites the emitted `define([...])` deps |
| Header preserved | `removeComments: false` (default) + the blank-line rule above |
| ESM source → AMD output | `"module": "amd"` in `tsconfig.json` |

## Notes

- **TypeScript is pinned to 5.x.** TypeScript 6/7 removed `module: amd`. This boilerplate targets SuiteScript's `define` format, so it stays on the last 5.x line (`^5.9`). See below to switch to native ESM.
- **Preferring native ESM?** SuiteScript 2.1 also runs native `import`/`export`. Change `tsconfig.json` to `"module": "es2020"` (and `"moduleResolution": "bundler"`) with the latest TypeScript, and drop the AMD note — the alias-resolution step still applies.

## License

MIT
