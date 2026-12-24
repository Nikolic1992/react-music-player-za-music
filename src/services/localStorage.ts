import type * as z from "zod/mini";

export function setStorageValue(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked; the app still works without persistence.
  }
}

/** Reads a stored value, or returns null when it is missing, corrupted or inaccessible. */
export function getStorageValue<T extends z.ZodMiniType>(
  key: string,
  schema: T,
): z.output<T> | null {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? null : schema.parse(JSON.parse(value));
  } catch {
    return null;
  }
}
