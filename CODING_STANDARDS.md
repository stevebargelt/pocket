# Pocket coding standards

Pocket's own rules, on top of the shared
[docs/agents/coding-standards.md](docs/agents/coding-standards.md). Each rule
below is an error in `npm run lint` (type-aware ESLint, configured in
[eslint.config.js](eslint.config.js)), which CI runs on every pull request and
push to `main`. There is no lint baseline and no `eslint-disable` in the code.

- A `switch` over a union names every member, and no `default` stands in for
  one, so a new member fails the lint until each switch decides what to do with
  it. Enforced by `@typescript-eslint/switch-exhaustiveness-check`
  (`considerDefaultExhaustiveForUnions: false`).
- Every promise is awaited, `.catch`ed where it is made, or marked `void`.
  Enforced by `@typescript-eslint/no-floating-promises`. The exception is
  `node:test`'s `test`, `it`, `describe` and `suite`, whose promises the test
  runner tracks itself.
- No async function goes where a `void` callback is expected (an event
  handler, a `forEach` callback). Wrap it: `onClick={() => void run()}`.
  Enforced by `@typescript-eslint/no-misused-promises`.
- Throw an `Error` (or a subclass), never a string or a plain object. Enforced
  by `@typescript-eslint/only-throw-error`.
- No `any`. Enforced by `@typescript-eslint/no-explicit-any`.
- No non-null assertion (`x!`). Check the value, use `??`, or in tests call
  `defined()` from `test/helpers/narrow.ts`. Enforced by
  `@typescript-eslint/no-non-null-assertion`.
- No type assertion (`x as T`, `<T>x`) except `as const`. Annotate the
  variable instead (`const row: T = JSON.parse(text)`), type SQLite rows with
  `db.prepare<Params, Row>(sql)`, narrow with a type guard, or in tests call
  `instanceOf()` from `test/helpers/narrow.ts`. Enforced by
  `@typescript-eslint/consistent-type-assertions` (`assertionStyle: "never"`).
