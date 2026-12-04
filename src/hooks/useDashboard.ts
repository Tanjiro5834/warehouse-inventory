import { useState, useEffect, useCallback } from "react";
import { consumableRepository } from "../repositories/consumableRepository";
import { toolRepository } from "../repositories/toolRepository";
import { transactionRepository } from "../repositories/transactionRepository";
import type { Transaction } from "../types/models";

export function useDashboard() {
  const [stats, setStats] = useState({
    totalConsumables: 0,
    totalTools: 0,
    lowStock: 0,
    outOfStock: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>(
    [],
  );

  const refresh = useCallback(() => {
    const consumables = consumableRepository.getAll();
    const tools = toolRepository.getAll();
    const transactions = transactionRepository.getAll();

    // Calculate stats
    let low = 0;
    let out = 0;
    consumables.forEach((c) => {
      if (c.quantity === 0) out++;
      else if (c.quantity <= c.reorderLevel) low++;
    });

    setStats({
      totalConsumables: consumables.length,
      totalTools: tools.length,
      lowStock: low,
      outOfStock: out,
    });

    // Get recent 5 transactions (sorted by date descending)
    const sortedTx = [...transactions].sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
    );
    setRecentTransactions(sortedTx.slice(0, 5));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { stats, recentTransactions, refresh };
}
