import { useEffect, useState } from "react";
import { useTechnicians } from "../hooks/useTechnicians";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { Technician } from "../types/models";

export function TechniciansPage() {
  const {
    technicians,
    refresh,
    createTechnician,
    updateTechnician,
    deleteTechnician,
  } = useTechnicians();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    refresh();
  }, [refresh]);

  const openForm = (tech?: Technician) => {
    if (tech) {
      setEditingId(tech.id);
      setName(tech.name);
      setEmail(tech.email);
      setPhone(tech.phone);
      setDepartment(tech.department);
    } else {
      setEditingId(null);
      setName("");
      setEmail("");
      setPhone("");
      setDepartment("");
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      showToast("Name is required", "error");
      return;
    }

    if (editingId) {
      const existing = technicians.find((t) => t.id === editingId);
      if (existing) {
        updateTechnician({ ...existing, name, email, phone, department });
        showToast("Technician updated", "success");
      }
    } else {
      createTechnician({ name, email, phone, department });
      showToast("Technician created", "success");
    }

    setIsModalOpen(false);
  };

  const columns: Column<Technician>[] = [
    {
      header: "Name",
      accessor: (item) => (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
            {item.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .substring(0, 2)
              .toUpperCase()}
          </div>
          <span className="font-medium text-slate-900">{item.name}</span>
        </div>
      ),
    },
    {
      header: "Department / ID",
      accessor: "department",
      className: "text-slate-500 font-mono text-xs",
    },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phone" },
    {
      header: "Actions",
      accessor: (item) => (
        <div className="flex gap-3">
          <button
            onClick={() => openForm(item)}
            className="text-brand-600 hover:underline text-xs font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => {
              if (confirm("Delete technician?")) {
                deleteTechnician(item.id);
                showToast("Technician deleted", "info");
              }
            }}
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
        <h1 className="text-2xl font-bold text-slate-900">Technicians</h1>
        <Button onClick={() => openForm()}>+ Add Technician</Button>
      </div>

      <DataTable
        data={technicians}
        columns={columns}
        searchPlaceholder="Search by name or ID..."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Technician" : "Add Technician"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Department / Employee ID"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingId ? "Save Changes" : "Create"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
