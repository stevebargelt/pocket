// Runtime-checked narrowing for tests, used instead of `as` and `!` (which the
// lint forbids because they switch the type checker off). Each throws, failing
// the test, when the value is not what the test expected.

/** Return `value`, or throw when it is null or undefined. */
export function defined<T>(value: T | null | undefined, what = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`expected ${what} to be defined, got ${String(value)}`);
  }
  return value;
}

/** Return `value` narrowed to `ctor`'s instance type, or throw when it is not one. */
export function instanceOf<T>(value: unknown, ctor: abstract new (...args: never[]) => T): T {
  if (!(value instanceof ctor)) {
    throw new Error(`expected an instance of ${ctor.name}`);
  }
  return value;
}
