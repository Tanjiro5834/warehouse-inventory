import { useState, useCallback } from "react";
import { transactionRepository } from "../repositories/transactionRepository";
import type { Transaction } from "../types/models";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const refresh = useCallback(() => {
    // Sort by newest first
    const all = transactionRepository.getAll();
    setTransactions(
      all.sort(
        (a, b) =>
          new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
      ),
    );
  }, []);

  return { transactions, refresh };
}
