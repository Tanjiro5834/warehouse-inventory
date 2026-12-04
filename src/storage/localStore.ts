/**
 * Typed localStorage wrapper.
 *
 * Guarantees:
 * - read<T> never throws; returns [] for missing, corrupt, or non-array JSON.
 * - write<T> returns a discriminated result instead of throwing on quota errors.
 */

export type StorageErrorKind =
  | "quota"
  | "unavailable"
  | "serialize"
  | "unknown";

export interface StorageError {
  kind: StorageErrorKind;
  message: string;
}

export type WriteResult = { ok: true } | { ok: false; error: StorageError };

function isStorageAvailable(): boolean {
  try {
    const probe = "__wims_probe__";
    window.localStorage.setItem(probe, probe);
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function toStorageError(err: unknown): StorageError {
  if (err instanceof DOMException) {
    if (
      err.name === "QuotaExceededError" ||
      err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      err.code === 22 ||
      err.code === 1014
    ) {
      return {
        kind: "quota",
        message: "Storage is full. Export and reset some data to free space.",
      };
    }
    return { kind: "unknown", message: err.message };
  }
  if (err instanceof Error) {
    return { kind: "unknown", message: err.message };
  }
  return { kind: "unknown", message: "Unknown storage error." };
}

export function read<T>(key: string): T[] {
  if (!isStorageAvailable()) return [];
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return [];
  }
  if (raw === null) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.warn(`[wims] Key "${key}" did not contain an array; ignoring.`);
      return [];
    }
    return parsed as T[];
  } catch (err) {
    console.warn(`[wims] Corrupt JSON at "${key}"; ignoring.`, err);
    return [];
  }
}

export function write<T>(key: string, value: T[]): WriteResult {
  if (!isStorageAvailable()) {
    return {
      ok: false,
      error: {
        kind: "unavailable",
        message: "localStorage is not available in this browser/context.",
      },
    };
  }
  let serialized: string;
  try {
    serialized = JSON.stringify(value);
  } catch (err) {
    return {
      ok: false,
      error: { kind: "serialize", message: toStorageError(err).message },
    };
  }
  try {
    window.localStorage.setItem(key, serialized);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: toStorageError(err) };
  }
}

export function readSchemaVersion(versionKey: string): number {
  if (!isStorageAvailable()) return 0;
  try {
    const raw = window.localStorage.getItem(versionKey);
    if (raw === null) return 0;
    const n = Number.parseInt(raw, 10);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

export function writeSchemaVersion(
  versionKey: string,
  version: number,
): WriteResult {
  if (!isStorageAvailable()) {
    return {
      ok: false,
      error: {
        kind: "unavailable",
        message: "localStorage is not available.",
      },
    };
  }
  try {
    window.localStorage.setItem(versionKey, String(version));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: toStorageError(err) };
  }
}

export function removeKey(key: string): void {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
