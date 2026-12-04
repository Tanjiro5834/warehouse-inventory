import { getExportableKeys, resetAllData } from "../storage/migration";

export function useDataManagement() {
  const exportData = () => {
    const data: Record<string, unknown> = {};
    getExportableKeys().forEach((key) => {
      const raw = localStorage.getItem(key);
      if (raw) {
        try {
          data[key] = JSON.parse(raw);
        } catch {
          // ignore corrupt
        }
      }
    });

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wims-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = async (file: File) => {
    return new Promise<void>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target?.result as string);
          Object.entries(json).forEach(([key, value]) => {
            localStorage.setItem(key, JSON.stringify(value));
          });
          resolve();
        } catch (err) {
          reject(new Error("Invalid JSON file."));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsText(file);
    });
  };

  const resetDatabase = () => {
    resetAllData();
  };

  return { exportData, importData, resetDatabase };
}
