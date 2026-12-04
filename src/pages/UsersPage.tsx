import { useState, useEffect } from "react";
import { userRepository } from "../repositories/userRepository";
import { DataTable, type Column } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { useToast } from "../components/Toast";
import type { User } from "../types/models";
import { authService } from "../services/authService"; // We'll need to add a register method

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useToast();

  // Form State
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const refresh = () => setUsers(userRepository.getAll());

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !displayName || !password) {
      showToast("All fields are required", "error");
      return;
    }

    try {
      // We need to add a createUser method to authService to handle hashing
      await authService.createUser(username, displayName, password, isAdmin);
      showToast("User created successfully", "success");
      setIsModalOpen(false);
      refresh();
      setUsername("");
      setDisplayName("");
      setPassword("");
      setIsAdmin(false);
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  const columns: Column<User>[] = [
    {
      header: "Username",
      accessor: "username",
      className: "font-medium text-slate-900",
    },
    { header: "Display Name", accessor: "displayName" },
    {
      header: "Role",
      accessor: (item) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${item.isAdmin ? "bg-brand-100 text-brand-700" : "bg-slate-100 text-slate-600"}`}
        >
          {item.isAdmin ? "Admin" : "Staff"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Users</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ Add User</Button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        searchPlaceholder="Search users..."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add User"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <Input
            label="Display Name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isAdmin"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            <label
              htmlFor="isAdmin"
              className="text-sm font-medium text-slate-700"
            >
              Grant Admin Access
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create User</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
