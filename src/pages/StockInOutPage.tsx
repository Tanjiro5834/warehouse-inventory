import { useEffect, useState } from "react";
import { useStock } from "../hooks/useStock";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/Toast";

export function StockInOutPage({ type }: { type: "in" | "out" }) {
  const { consumables, refresh, stockIn, stockOut } = useStock();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [serials, setSerials] = useState("");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!selectedId) {
      showToast("Please select an item", "error");
      return;
    }

    const qty = Number(quantity);
    if (qty <= 0) {
      showToast("Quantity must be greater than 0", "error");
      return;
    }

    const serialList = serials
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (type === "in") {
        stockIn(selectedId, qty, serialList, user.id);
        showToast(`Successfully added ${qty} items`, "success");
      } else {
        stockOut(selectedId, qty, serialList, user.id);
        showToast(`Successfully removed ${qty} items`, "success");
      }
      setSelectedId("");
      setQuantity("1");
      setSerials("");
    } catch (err: any) {
      // This catches the typed errors from Phase 3 (e.g., InsufficientStock)
      showToast(err.message, "error");
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {type === "in" ? "Stock In (Receive)" : "Stock Out (Issue)"}
        </h1>
        <p className="text-sm text-slate-500">
          {type === "in"
            ? "Add inventory to the warehouse."
            : "Remove inventory from the warehouse."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Select Consumable
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            required
          >
            <option value="">-- Choose an item --</option>
            {consumables.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} (SKU: {c.sku}) - Current Qty: {c.quantity}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Quantity"
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <Input
          label="Serials (Optional)"
          value={serials}
          onChange={(e) => setSerials(e.target.value)}
          placeholder="E.g., SN-001, SN-002, SN-003"
        />
        <p className="text-xs text-slate-500 -mt-2">
          Separate multiple serials with a comma.
        </p>

        <div className="pt-4">
          <Button
            type="submit"
            className="w-full"
            variant={type === "in" ? "primary" : "danger"}
          >
            {type === "in" ? "Confirm Stock In" : "Confirm Stock Out"}
          </Button>
        </div>
      </form>
    </div>
  );
}
