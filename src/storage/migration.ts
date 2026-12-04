import {
  ALL_COLLECTION_KEYS,
  SCHEMA_VERSION_KEY,
  STORAGE_SCHEMA_VERSION,
} from "./keys";
import { readSchemaVersion, removeKey, writeSchemaVersion } from "./localStore";

export function runMigrations(): {
  from: number;
  to: number;
  migrated: boolean;
} {
  const current = STORAGE_SCHEMA_VERSION;
  const stored = readSchemaVersion(SCHEMA_VERSION_KEY);

  if (stored === current) {
    return { from: stored, to: current, migrated: false };
  }

  if (stored > current) {
    console.warn(
      `[wims] Stored schema version (${stored}) is newer than this build (${current}). ` +
        `Data will not be migrated; reload with a matching app version.`,
    );
    return { from: stored, to: current, migrated: false };
  }

  let working = stored;
  if (working === 0) {
    working = current;
  }

  writeSchemaVersion(SCHEMA_VERSION_KEY, current);
  return { from: stored, to: current, migrated: stored !== 0 };
}

export function resetAllData(): void {
  for (const key of ALL_COLLECTION_KEYS) {
    removeKey(key);
  }
  removeKey(SCHEMA_VERSION_KEY);
}

export function getExportableKeys(): readonly string[] {
  return [...ALL_COLLECTION_KEYS, SCHEMA_VERSION_KEY];
}
