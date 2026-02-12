// Shared validation helpers.
// Integrate with a validation library later.

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
