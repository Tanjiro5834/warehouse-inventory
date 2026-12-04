import { read, write } from "../storage/localStore";
import type { Entity } from "../types/models";

/**
 * Generic CRUD interface for localStorage-backed collections.
 * Note: Repositories contain NO business logic (no stock checks, no auth).
 * They only handle persistence.
 */
export interface IBaseRepository<T extends Entity> {
  getAll(): T[];
  getById(id: string): T | undefined;
  create(item: T): void;
  update(item: T): void;
  delete(id: string): void;
  saveAll(items: T[]): void;
}

export class BaseRepository<T extends Entity> implements IBaseRepository<T> {
  protected collectionKey: string;

  constructor(collectionKey: string) {
    this.collectionKey = collectionKey;
  }

  getAll(): T[] {
    return read<T>(this.collectionKey);
  }

  getById(id: string): T | undefined {
    return this.getAll().find((item) => item.id === id);
  }

  create(item: T): void {
    const items = this.getAll();
    items.push(item);
    this.saveAll(items);
  }

  update(item: T): void {
    const items = this.getAll();
    const index = items.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      items[index] = item;
      this.saveAll(items);
    }
  }

  delete(id: string): void {
    const items = this.getAll();
    const filtered = items.filter((i) => i.id !== id);
    this.saveAll(filtered);
  }

  saveAll(items: T[]): void {
    const result = write(this.collectionKey, items);
    if (!result.ok) {
      // In Phase 3, services will catch this and handle rollbacks via atomicWrite.
      throw new Error(
        `Failed to save to ${this.collectionKey}: ${result.error.message}`,
      );
    }
  }
}
