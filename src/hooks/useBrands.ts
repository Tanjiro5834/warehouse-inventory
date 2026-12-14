// src/hooks/useBrands.ts
import { useState, useCallback } from "react";
import { brandRepository } from "../repositories/brandRepository";
import type { Brand } from "../types/models";

export function useBrands() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(() => {
    setIsLoading(true);
    try {
      setBrands(brandRepository.getAll());
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBrand = (data: Omit<Brand, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    const newItem: Brand = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    brandRepository.create(newItem);
    refresh();
  };

  const deleteBrand = (id: string) => {
    brandRepository.delete(id);
    refresh();
  };

  return {
    brands,
    isLoading,
    refresh,
    createBrand,
    deleteBrand,
  };
}
