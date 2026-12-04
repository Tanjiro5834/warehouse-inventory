export const STORAGE_SCHEMA_VERSION = 1 as const;

export const SCHEMA_VERSION_KEY = "wims:v1:schema-version" as const;

/**
 * One key per collection. Values are JSON arrays of the corresponding model.
 */
export const COLLECTIONS = {
  users: "wims:v1:users",
  units: "wims:v1:units",
  suppliers: "wims:v1:suppliers",
  technicians: "wims:v1:technicians",
  consumables: "wims:v1:consumables",
  tools: "wims:v1:tools",
  toolCheckouts: "wims:v1:tool-checkouts",
  stockInRecords: "wims:v1:stock-in-records",
  stockOutRecords: "wims:v1:stock-out-records",
  transactions: "wims:v1:transactions",
} as const;

export type CollectionName = keyof typeof COLLECTIONS;
export type CollectionKey = (typeof COLLECTIONS)[CollectionName];

export const ALL_COLLECTION_KEYS: CollectionKey[] = Object.values(COLLECTIONS);
