import { useEffect, useState } from "react";
import { useBrands } from "../hooks/useBrands"; // <-- Points to the new hook
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { Brand } from "../types/models"; // <-- Points to the new model

export function BrandsPage() {
  const { brands, refresh, createBrand, deleteBrand } = useBrands();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [indoorModel, setIndoorModel] = useState("");
  const [outdoorModel, setOutdoorModel] = useState("");
  const [serialNumber, setSerialNumber] = useState("");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName) return showToast("Brand Name is required", "error");

    createBrand({ brandName, indoorModel, outdoorModel, serialNumber });
    showToast("Brand created", "success");
    setIsModalOpen(false);

    // Reset form
    setBrandName("");
    setIndoorModel("");
    setOutdoorModel("");
    setSerialNumber("");
  };

  const columns: Column<Brand>[] = [
    {
      header: "Brand Name",
      accessor: "brandName",
      className: "font-medium text-slate-900",
    },
    { header: "Indoor Model", accessor: "indoorModel" },
    { header: "Outdoor Model", accessor: "outdoorModel" },
    { header: "Serial Number", accessor: "serialNumber" },
    {
      header: "Actions",
      accessor: (item) => (
        <button
          onClick={() => {
            if (confirm("Delete brand?")) {
              deleteBrand(item.id);
              showToast("Deleted", "info");
            }
          }}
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
        <h1 className="text-2xl font-bold text-slate-900">Brands</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ Add Brand</Button>
      </div>

      <DataTable
        data={brands}
        columns={columns}
        searchPlaceholder="Search brands or serials..."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Brand"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Brand Name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            required
          />
          <Input
            label="Indoor Model"
            value={indoorModel}
            onChange={(e) => setIndoorModel(e.target.value)}
          />
          <Input
            label="Outdoor Model"
            value={outdoorModel}
            onChange={(e) => setOutdoorModel(e.target.value)}
          />
          <Input
            label="Serial Number"
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
