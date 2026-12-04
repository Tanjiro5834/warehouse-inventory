import { useState, useCallback } from "react";
import { supplierRepository } from "../repositories/supplierRepository";
import type { Supplier } from "../types/models";

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  const refresh = useCallback(() => {
    setSuppliers(supplierRepository.getAll());
  }, []);

  const createSupplier = (
    data: Omit<Supplier, "id" | "createdAt" | "updatedAt">,
  ) => {
    const now = new Date().toISOString();
    const newItem: Supplier = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    supplierRepository.create(newItem);
    refresh();
  };

  const deleteSupplier = (id: string) => {
    supplierRepository.delete(id);
    refresh();
  };

  return { suppliers, refresh, createSupplier, deleteSupplier };
}
