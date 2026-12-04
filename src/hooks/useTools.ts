import { useState, useCallback } from "react";
import { toolRepository } from "../repositories/toolRepository";
import { technicianRepository } from "../repositories/technicianRepository";
import { toolService } from "../services/toolService";
import { TransactionType } from "../types/enums";
import type { Tool, Technician } from "../types/models";

export function useTools() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(() => {
    setIsLoading(true);
    try {
      setTools(toolRepository.getAll());
      setTechnicians(technicianRepository.getAll());
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTool = (data: Omit<Tool, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    const newItem: Tool = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    toolRepository.create(newItem);
    refresh();
  };

  const checkoutTool = (toolId: string, technicianId: string, note: string) => {
    const tool = toolRepository.getById(toolId);
    if (!tool) throw new Error("Tool not found");

    const now = new Date().toISOString();
    const ledger = {
      type: TransactionType.ToolCheckout,
      referenceId: "", // Will be filled by the service
      consumableId: null,
      toolId: toolId,
      quantityDelta: 0,
      note: note || `Checked out to technician`,
      occurredAt: now,
    };

    // Call the Phase 3 Service (handles atomic write and throws errors)
    toolService.checkout(toolId, technicianId, ledger);
    refresh();
  };

  const deleteTool = (id: string) => {
    toolRepository.delete(id);
    refresh();
  };

  return {
    tools,
    technicians,
    isLoading,
    refresh,
    createTool,
    checkoutTool,
    deleteTool,
  };
}
