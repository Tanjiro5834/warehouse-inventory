import type { CollectionKey } from "./keys";
import { read, write, type WriteResult } from "./localStore";

export interface AtomicWriteFailure {
  key: CollectionKey | string;
  error: { kind: string; message: string };
}

export type AtomicWriteResult =
  | { ok: true }
  | { ok: false; failure: AtomicWriteFailure };

/**
 * Multi-collection atomic write helper.
 *
 * 1. Snapshot every affected key.
 * 2. Run the caller's writer (which performs all writes in order).
 * 3. On any write failure, restore every snapshot, then surface the error.
 */
export function atomicWrite(
  keys: readonly string[],
  writer: () => WriteResult,
): AtomicWriteResult {
  // Snapshot: capture the *parsed* arrays so a rollback re-serializes them.
  const snapshots = new Map<string, unknown[]>();
  for (const key of keys) {
    snapshots.set(key, read<unknown>(key));
  }

  const result = writer();
  if (result.ok) return { ok: true };

  // Roll back every snapshot, best-effort.
  for (const [key, value] of snapshots) {
    const restore = write(key, value);
    if (!restore.ok) {
      console.error(
        `[wims] Rollback failed for "${key}": ${restore.error.message}`,
      );
    }
  }

  return {
    ok: false,
    failure: {
      key: "<transaction>",
      error: { kind: result.error.kind, message: result.error.message },
    },
  };
}
