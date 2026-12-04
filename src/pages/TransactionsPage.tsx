import { useEffect } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { DataTable, type Column } from "../components/ui/DataTable";
import { TransactionType } from "../types/enums";
import type { Transaction } from "../types/models";

export function TransactionsPage() {
  const { transactions, refresh } = useTransactions();

  useEffect(() => {
    refresh();
  }, [refresh]);

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const columns: Column<Transaction>[] = [
    {
      header: "Date",
      accessor: (item) => formatDate(item.occurredAt),
      className: "text-slate-500 text-sm",
    },
    {
      header: "Type",
      accessor: (item) => {
        let color = "bg-slate-100 text-slate-700";
        if (item.type === TransactionType.StockIn)
          color = "bg-green-100 text-green-700";
        if (item.type === TransactionType.StockOut)
          color = "bg-red-100 text-red-700";
        if (item.type === TransactionType.ToolCheckout)
          color = "bg-blue-100 text-blue-700";
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${color}`}
          >
            {item.type}
          </span>
        );
      },
    },
    {
      header: "Change",
      accessor: (item) => {
        if (item.quantityDelta === 0) return "-";
        return (
          <span
            className={
              item.quantityDelta > 0
                ? "text-green-600 font-medium"
                : "text-red-600 font-medium"
            }
          >
            {item.quantityDelta > 0 ? "+" : ""}
            {item.quantityDelta}
          </span>
        );
      },
    },
    { header: "Details / Note", accessor: "note", className: "text-slate-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Transaction History
        </h1>
        <p className="text-sm text-slate-500">
          Audit log of all stock movements and tool checkouts.
        </p>
      </div>
      <DataTable
        data={transactions}
        columns={columns}
        searchPlaceholder="Search history..."
        itemsPerPage={15}
      />
    </div>
  );
}
