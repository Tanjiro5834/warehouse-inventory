import { useState, useCallback } from "react";
import { technicianRepository } from "../repositories/technicianRepository";
import type { Technician } from "../types/models";

export function useTechnicians() {
  const [technicians, setTechnicians] = useState<Technician[]>([]);

  const refresh = useCallback(() => {
    setTechnicians(technicianRepository.getAll());
  }, []);

  const createTechnician = (
    data: Omit<Technician, "id" | "createdAt" | "updatedAt">,
  ) => {
    const now = new Date().toISOString();
    const newItem: Technician = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    technicianRepository.create(newItem);
    refresh();
  };

  const updateTechnician = (item: Technician) => {
    technicianRepository.update({
      ...item,
      updatedAt: new Date().toISOString(),
    });
    refresh();
  };

  const deleteTechnician = (id: string) => {
    technicianRepository.delete(id);
    refresh();
  };

  return {
    technicians,
    refresh,
    createTechnician,
    updateTechnician,
    deleteTechnician,
  };
}
