import { atomicWrite } from "../storage/transaction";
import { COLLECTIONS } from "../storage/keys";
import { toolRepository } from "../repositories/toolRepository";
import { toolCheckoutRepository } from "../repositories/toolCheckoutRepository";
import { transactionRepository } from "../repositories/transactionRepository";
import type { ToolCheckout, Transaction } from "../types/models";
import { ToolStatus, TransactionType } from "../types/enums";
import { AlreadyCheckedOutError } from "./errors";

export const toolService = {
  checkout(
    toolId: string,
    technicianId: string,
    ledger: Omit<Transaction, "id" | "createdAt" | "updatedAt">,
  ): void {
    const tool = toolRepository.getById(toolId);
    if (!tool) throw new Error("Tool not found");
    if (tool.status === ToolStatus.CheckedOut) {
      throw new AlreadyCheckedOutError(tool.name);
    }

    const now = new Date().toISOString();
    const checkout: ToolCheckout = {
      id: crypto.randomUUID(),
      toolId,
      technicianId,
      checkedOutAt: now,
      checkedInAt: null,
      notes: "",
      createdAt: now,
      updatedAt: now,
    };
    const fullLedger: Transaction = {
      ...ledger,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    const result = atomicWrite(
      [COLLECTIONS.tools, COLLECTIONS.toolCheckouts, COLLECTIONS.transactions],
      () => {
        tool.status = ToolStatus.CheckedOut;
        tool.updatedAt = now;
        toolRepository.update(tool);
        toolCheckoutRepository.create(checkout);
        transactionRepository.create(fullLedger);
        return { ok: true };
      },
    );

    if (!result.ok) {
      throw new Error(
        `Checkout failed and was rolled back: ${result.failure.error.message}`,
      );
    }
  },
};
