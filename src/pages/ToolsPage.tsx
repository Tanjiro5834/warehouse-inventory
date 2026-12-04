import { useEffect, useState } from "react";
import { useTools } from "../hooks/useTools";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { Tool } from "../types/models";
import { ItemCategory, ToolStatus } from "../types/enums";

export function ToolsPage() {
  const { tools, technicians, refresh, createTool, checkoutTool, deleteTool } =
    useTools();
  const { showToast } = useToast();

  // Add Tool State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [serial, setSerial] = useState("");

  // Checkout State
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [technicianId, setTechnicianId] = useState("");
  const [checkoutNote, setCheckoutNote] = useState("");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleAddTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku || !serial) {
      showToast("Name, SKU, and Serial are required", "error");
      return;
    }

    createTool({
      name,
      sku,
      category: ItemCategory.Tool,
      status: ToolStatus.Available,
      serialNumber: serial,
      supplierId: null,
      location: "Tool Room",
      notes: "",
    });

    showToast("Tool added successfully", "success");
    setIsAddModalOpen(false);
    setName("");
    setSku("");
    setSerial("");
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTool || !technicianId) {
      showToast("Please select a technician", "error");
      return;
    }

    try {
      checkoutTool(selectedTool.id, technicianId, checkoutNote);
      showToast(`Checked out ${selectedTool.name}`, "success");
      setIsCheckoutModalOpen(false);
      setCheckoutNote("");
      setTechnicianId("");
      setSelectedTool(null);
    } catch (err: any) {
      // Catch the typed error from Phase 3
      showToast(err.message, "error");
    }
  };

  const openCheckoutModal = (tool: Tool) => {
    if (tool.status !== ToolStatus.Available) {
      showToast("This tool is not available for checkout.", "error");
      return;
    }
    setSelectedTool(tool);
    setIsCheckoutModalOpen(true);
  };

  const columns: Column<Tool>[] = [
    {
      header: "Name",
      accessor: "name",
      className: "font-medium text-slate-900",
    },
    { header: "SKU", accessor: "sku" },
    { header: "Serial", accessor: "serialNumber" },
    {
      header: "Status",
      accessor: (item) => {
        if (item.status === ToolStatus.Available)
          return <span className="text-green-600 font-medium">Available</span>;
        if (item.status === ToolStatus.CheckedOut)
          return <span className="text-blue-600 font-medium">Checked Out</span>;
        return (
          <span className="text-amber-600 font-medium">{item.status}</span>
        );
      },
    },
    {
      header: "Actions",
      accessor: (item) => (
        <div className="flex gap-3">
          <button
            onClick={() => openCheckoutModal(item)}
            className="text-brand-600 hover:underline text-xs font-medium"
            disabled={item.status !== ToolStatus.Available}
          >
            Checkout
          </button>
          <button
            onClick={() => deleteTool(item.id)}
            className="text-red-600 hover:underline text-xs"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Tools</h1>
        <Button onClick={() => setIsAddModalOpen(true)}>+ Add Tool</Button>
      </div>

      <DataTable
        data={tools}
        columns={columns}
        searchPlaceholder="Search by name or serial..."
      />

      {/* Add Tool Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Tool"
      >
        <form onSubmit={handleAddTool} className="space-y-4">
          <Input
            label="Tool Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="SKU"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
          />
          <Input
            label="Serial Number"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Tool</Button>
          </div>
        </form>
      </Modal>

      {/* Checkout Modal */}
      <Modal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        title={`Checkout: ${selectedTool?.name}`}
      >
        <form onSubmit={handleCheckoutSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">
              Assign to Technician
            </label>
            <select
              value={technicianId}
              onChange={(e) => setTechnicianId(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              required
            >
              <option value="">-- Select Technician --</option>
              {technicians.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.name}
                </option>
              ))}
            </select>
            {technicians.length === 0 && (
              <p className="text-xs text-red-500 mt-1">
                No technicians found. Please add one first.
              </p>
            )}
          </div>

          <Input
            label="Notes (Optional)"
            value={checkoutNote}
            onChange={(e) => setCheckoutNote(e.target.value)}
            placeholder="E.g., Project X, Site B"
          />

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsCheckoutModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={technicians.length === 0}>
              Confirm Checkout
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
