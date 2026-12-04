import { useEffect, useState } from "react";
import { useConsumables } from "../hooks/useConsumables";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { Consumable } from "../types/models";
import { StockStatus, ItemCategory } from "../types/enums";

export function ConsumablesPage() {
  const { consumables, refresh, createConsumable, deleteConsumable } =
    useConsumables();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [reorderLevel, setReorderLevel] = useState("5");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku) {
      showToast("Name and SKU are required", "error");
      return;
    }

    createConsumable({
      name,
      sku,
      category: ItemCategory.Consumable,
      quantity: Number(quantity),
      reorderLevel: Number(reorderLevel),
      unitId: "dummy-unit", // We will hook up Units later
      supplierId: null,
      location: "A1",
      notes: "",
    });

    showToast("Consumable created successfully", "success");
    setIsModalOpen(false);
    // Reset form
    setName("");
    setSku("");
    setQuantity("0");
    setReorderLevel("5");
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      deleteConsumable(id);
      showToast("Item deleted", "info");
    }
  };

  // Derive Stock Status (Business rule applied to UI)
  const getStockStatus = (qty: number, reorder: number) => {
    if (qty === 0)
      return <span className="text-red-600 font-medium">Out of Stock</span>;
    if (qty <= reorder)
      return <span className="text-amber-600 font-medium">Low Stock</span>;
    return <span className="text-green-600 font-medium">In Stock</span>;
  };

  const columns: Column<Consumable>[] = [
    {
      header: "Name",
      accessor: "name",
      className: "font-medium text-slate-900",
    },
    { header: "SKU", accessor: "sku" },
    { header: "Quantity", accessor: "quantity" },
    {
      header: "Status",
      accessor: (item) => getStockStatus(item.quantity, item.reorderLevel),
    },
    {
      header: "Actions",
      accessor: (item) => (
        <button
          onClick={() => handleDelete(item.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Consumables</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ Add Consumable</Button>
      </div>

      <DataTable
        data={consumables}
        columns={columns}
        searchPlaceholder="Search by name or SKU..."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Consumable"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Name"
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
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Quantity"
              type="number"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
            <Input
              label="Reorder Level"
              type="number"
              min="0"
              value={reorderLevel}
              onChange={(e) => setReorderLevel(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Item</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
