import { useRef } from "react";
import { useDataManagement } from "../hooks/useDataManagement";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/Toast";

export function SettingsPage() {
  const { exportData, importData, resetDatabase } = useDataManagement();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importData(file);
      showToast("Data imported successfully. Reloading...", "success");
      setTimeout(() => window.location.reload(), 1500);
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  const handleReset = () => {
    if (confirm("WARNING: This will delete ALL data. Are you sure?")) {
      resetDatabase();
      showToast("Database wiped. Reloading...", "info");
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings & Data</h1>
        <p className="text-sm text-slate-500">Manage your local database.</p>
      </div>

      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Backup & Restore
        </h2>
        <p className="text-sm text-slate-500">
          Export your data to a JSON file or restore from a previous backup.
        </p>

        <div className="flex gap-3 pt-2">
          <Button onClick={exportData} variant="secondary">
            Export JSON
          </Button>

          <input
            type="file"
            accept=".json"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImport}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="secondary"
          >
            Import JSON
          </Button>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border border-red-200 bg-red-50 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-red-800">Danger Zone</h2>
        <p className="text-sm text-red-600">
          Once you delete your data, there is no going back.
        </p>

        <div className="pt-2">
          <Button onClick={handleReset} variant="danger">
            Reset All Data
          </Button>
        </div>
      </div>
    </div>
  );
}
