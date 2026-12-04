import { useEffect } from "react";
import { useDashboard } from "../hooks/useDashboard";
import { TransactionType } from "../types/enums";

export function DashboardPage() {
  const { stats, recentTransactions, refresh } = useDashboard();

  useEffect(() => {
    refresh();
  }, [refresh]);

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of your warehouse inventory.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Consumables
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {stats.totalConsumables}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Tools</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {stats.totalTools}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 shadow-sm">
          <p className="text-sm font-medium text-amber-700">Low Stock Items</p>
          <p className="mt-2 text-3xl font-bold text-amber-800">
            {stats.lowStock}
          </p>
        </div>
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 shadow-sm">
          <p className="text-sm font-medium text-red-700">Out of Stock</p>
          <p className="mt-2 text-3xl font-bold text-red-800">
            {stats.outOfStock}
          </p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>
        </div>
        <div className="p-0">
          {recentTransactions.length === 0 ? (
            <p className="p-6 text-sm text-slate-500 text-center">
              No recent transactions found.
            </p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {recentTransactions.map((tx) => (
                <li
                  key={tx.id}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                        tx.type === TransactionType.StockIn
                          ? "bg-green-100 text-green-700"
                          : tx.type === TransactionType.StockOut
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {tx.type === TransactionType.StockIn
                        ? "IN"
                        : tx.type === TransactionType.StockOut
                          ? "OUT"
                          : "T"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {tx.note || "Transaction recorded"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDate(tx.occurredAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-slate-600">
                    {tx.quantityDelta !== 0 && (
                      <span
                        className={
                          tx.quantityDelta > 0
                            ? "text-green-600"
                            : "text-red-600"
                        }
                      >
                        {tx.quantityDelta > 0 ? "+" : ""}
                        {tx.quantityDelta}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
