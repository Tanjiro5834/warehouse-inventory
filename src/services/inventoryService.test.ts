import { describe, it, expect, beforeEach, vi } from "vitest";
import { inventoryService } from "./inventoryService";
import { consumableRepository } from "../repositories/consumableRepository";
import { InsufficientStockError } from "./errors";
import type { Consumable } from "../types/models";
import { ItemCategory, TransactionType } from "../types/enums";

// Mock localStorage for Node environment
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

describe("Inventory Service", () => {
  const testItem: Consumable = {
    id: "item-1",
    name: "Test Widget",
    sku: "W-001",
    category: ItemCategory.Consumable,
    unitId: "unit-1",
    quantity: 10,
    reorderLevel: 2,
    supplierId: null,
    location: "A1",
    notes: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  beforeEach(() => {
    window.localStorage.clear();
    consumableRepository.create(testItem);
  });

  it("should throw InsufficientStockError if stock out exceeds available", () => {
    const record = {
      reference: "OUT-001",
      issuedTo: "John",
      issuedAt: new Date().toISOString(),
      recordedByUserId: "user-1",
      lines: [
        { id: "line-1", consumableId: "item-1", quantity: 15, serials: [] },
      ],
    };
    const ledger = {
      type: TransactionType.StockOut,
      referenceId: "",
      consumableId: "item-1",
      toolId: null,
      quantityDelta: -15,
      note: "",
      occurredAt: new Date().toISOString(),
    };

    expect(() => inventoryService.stockOut(record, ledger)).toThrow(
      InsufficientStockError,
    );

    // Verify stock didn't change
    const item = consumableRepository.getById("item-1");
    expect(item?.quantity).toBe(10);
  });

  it("should successfully stock out and update quantities", () => {
    const record = {
      reference: "OUT-002",
      issuedTo: "John",
      issuedAt: new Date().toISOString(),
      recordedByUserId: "user-1",
      lines: [
        { id: "line-1", consumableId: "item-1", quantity: 5, serials: [] },
      ],
    };
    const ledger = {
      type: TransactionType.StockOut,
      referenceId: "",
      consumableId: "item-1",
      toolId: null,
      quantityDelta: -5,
      note: "",
      occurredAt: new Date().toISOString(),
    };

    inventoryService.stockOut(record, ledger);

    const item = consumableRepository.getById("item-1");
    expect(item?.quantity).toBe(5);
  });
});
