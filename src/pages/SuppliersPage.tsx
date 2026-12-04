import { useEffect, useState } from "react";
import { useSuppliers } from "../hooks/useSuppliers";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { Supplier } from "../types/models";

export function SuppliersPage() {
  const { suppliers, refresh, createSupplier, deleteSupplier } = useSuppliers();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return showToast("Name is required", "error");
    createSupplier({ name, contactPerson, email, phone, address });
    showToast("Supplier created", "success");
    setIsModalOpen(false);
    setName("");
    setContactPerson("");
    setEmail("");
    setPhone("");
    setAddress("");
  };

  const columns: Column<Supplier>[] = [
    {
      header: "Company Name",
      accessor: "name",
      className: "font-medium text-slate-900",
    },
    { header: "Contact Person", accessor: "contactPerson" },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phone" },
    {
      header: "Actions",
      accessor: (item) => (
        <button
          onClick={() => {
            if (confirm("Delete supplier?")) {
              deleteSupplier(item.id);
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
        <h1 className="text-2xl font-bold text-slate-900">Suppliers</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ Add Supplier</Button>
      </div>
      <DataTable
        data={suppliers}
        columns={columns}
        searchPlaceholder="Search suppliers..."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Supplier"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Company Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Contact Person"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Input
            label="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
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
