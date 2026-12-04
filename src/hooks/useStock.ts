import { useState, useCallback } from "react";
import { consumableRepository } from "../repositories/consumableRepository";
import { inventoryService } from "../services/inventoryService";
import { TransactionType } from "../types/enums";
import type { Consumable, StockInLine, StockOutLine } from "../types/models";

export function useStock() {
  const [consumables, setConsumables] = useState<Consumable[]>([]);

  const refresh = useCallback(() => {
    setConsumables(consumableRepository.getAll());
  }, []);

  const stockIn = (
    consumableId: string,
    quantity: number,
    serials: string[],
    userId: string,
  ) => {
    const now = new Date().toISOString();
    const line: StockInLine = {
      id: crypto.randomUUID(),
      consumableId,
      quantity,
      serials,
    };

    const record = {
      reference: `IN-${Date.now()}`,
      supplierId: null,
      receivedAt: now,
      recordedByUserId: userId,
      lines: [line],
    };

    const ledger = {
      type: TransactionType.StockIn,
      referenceId: "", // Service will handle
      consumableId,
      toolId: null,
      quantityDelta: quantity,
      note: `Stock In: +${quantity}`,
      occurredAt: now,
    };

    inventoryService.stockIn(record, ledger);
    refresh();
  };

  const stockOut = (
    consumableId: string,
    quantity: number,
    serials: string[],
    userId: string,
  ) => {
    const now = new Date().toISOString();
    const line: StockOutLine = {
      id: crypto.randomUUID(),
      consumableId,
      quantity,
      serials,
    };

    const record = {
      reference: `OUT-${Date.now()}`,
      issuedTo: "General Issue",
      issuedAt: now,
      recordedByUserId: userId,
      lines: [line],
    };

    const ledger = {
      type: TransactionType.StockOut,
      referenceId: "",
      consumableId,
      toolId: null,
      quantityDelta: -quantity,
      note: `Stock Out: -${quantity}`,
      occurredAt: now,
    };

    inventoryService.stockOut(record, ledger);
    refresh();
  };

  return { consumables, refresh, stockIn, stockOut };
}
