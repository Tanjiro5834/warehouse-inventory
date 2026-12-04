import { useState, useCallback } from "react";
import { consumableRepository } from "../repositories/consumableRepository";
import type { Consumable } from "../types/models";

export function useConsumables() {
  const [consumables, setConsumables] = useState<Consumable[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(() => {
    setIsLoading(true);
    try {
      setConsumables(consumableRepository.getAll());
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createConsumable = (
    data: Omit<Consumable, "id" | "createdAt" | "updatedAt">,
  ) => {
    const now = new Date().toISOString();
    const newItem: Consumable = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    consumableRepository.create(newItem);
    refresh();
  };

  const deleteConsumable = (id: string) => {
    consumableRepository.delete(id);
    refresh();
  };

  return {
    consumables,
    isLoading,
    refresh,
    createConsumable,
    deleteConsumable,
  };
}
