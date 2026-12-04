import { atomicWrite } from "../storage/transaction";
import { COLLECTIONS } from "../storage/keys";
import { consumableRepository } from "../repositories/consumableRepository";
import { stockInRepository } from "../repositories/stockInRepository";
import { stockOutRepository } from "../repositories/stockOutRepository";
import { transactionRepository } from "../repositories/transactionRepository";
import type {
  StockInRecord,
  StockOutRecord,
  Transaction,
  StockInLine,
  StockOutLine,
} from "../types/models";
import { TransactionType } from "../types/enums";
import { InsufficientStockError, SerialMismatchError } from "./errors";

export const inventoryService = {
  stockIn(
    record: Omit<StockInRecord, "id" | "createdAt" | "updatedAt">,
    ledger: Omit<Transaction, "id" | "createdAt" | "updatedAt">,
  ): void {
    const now = new Date().toISOString();
    const fullRecord: StockInRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    const fullLedger: Transaction = {
      ...ledger,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    // Atomic write across 3 collections
    const result = atomicWrite(
      [
        COLLECTIONS.stockInRecords,
        COLLECTIONS.consumables,
        COLLECTIONS.transactions,
      ],
      () => {
        stockInRepository.create(fullRecord);
        transactionRepository.create(fullLedger);

        // Update quantities
        const consumables = consumableRepository.getAll();
        for (const line of fullRecord.lines) {
          const item = consumables.find((c) => c.id === line.consumableId);
          if (item) {
            item.quantity += line.quantity;
            item.updatedAt = now;
          }
        }
        consumableRepository.saveAll(consumables);
        return { ok: true };
      },
    );

    if (!result.ok) {
      throw new Error(
        `Stock In failed and was rolled back: ${result.failure.error.message}`,
      );
    }
  },

  stockOut(
    record: Omit<StockOutRecord, "id" | "createdAt" | "updatedAt">,
    ledger: Omit<Transaction, "id" | "createdAt" | "updatedAt">,
  ): void {
    // 1. Validate Stock Limits & Serials before doing ANY writes
    const consumables = consumableRepository.getAll();

    for (const line of record.lines) {
      const item = consumables.find((c) => c.id === line.consumableId);
      if (!item) throw new Error(`Item not found: ${line.consumableId}`);

      if (item.quantity < line.quantity) {
        throw new InsufficientStockError(
          item.name,
          line.quantity,
          item.quantity,
        );
      }

      // Serial rule: if serials are provided, they must match quantity exactly
      if (line.serials.length > 0 && line.serials.length !== line.quantity) {
        throw new SerialMismatchError(
          `Serial count (${line.serials.length}) does not match quantity (${line.quantity}) for ${item.name}.`,
        );
      }
    }

    const now = new Date().toISOString();
    const fullRecord: StockOutRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    const fullLedger: Transaction = {
      ...ledger,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    // 2. Atomic write
    const result = atomicWrite(
      [
        COLLECTIONS.stockOutRecords,
        COLLECTIONS.consumables,
        COLLECTIONS.transactions,
      ],
      () => {
        stockOutRepository.create(fullRecord);
        transactionRepository.create(fullLedger);

        // Deduct quantities
        for (const line of fullRecord.lines) {
          const item = consumables.find((c) => c.id === line.consumableId);
          if (item) {
            item.quantity -= line.quantity;
            item.updatedAt = now;
          }
        }
        consumableRepository.saveAll(consumables);
        return { ok: true };
      },
    );

    if (!result.ok) {
      throw new Error(
        `Stock Out failed and was rolled back: ${result.failure.error.message}`,
      );
    }
  },
};
