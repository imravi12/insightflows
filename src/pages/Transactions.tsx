
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";
import { transactions } from "../data/dashboardData";

type Status = "Completed" | "Pending" | "Failed";

export default function Transactions() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const query = search.toLowerCase();

        const matchesSearch =
          item.customer.toLowerCase().includes(query) ||
          item.id.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query);

        const matchesStatus =
          status === "All" || item.status === status;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        return sortOrder === "asc"
          ? a.amount.localeCompare(b.amount, undefined, { numeric: true })
          : b.amount.localeCompare(a.amount, undefined, { numeric: true });
      });
  }, [search, status, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedTransactions = filteredTransactions.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatus = (value: string) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const toggleSort = () => {
    setSortOrder((previous) =>
      previous === "asc" ? "desc" : "asc"
    );
  };

  const getStatusStyle = (value: string) => {
    const styles: Record<Status, string> = {
      Completed:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
      Pending:
        "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
      Failed:
        "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    };

    return styles[value as Status] || "";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            All Transactions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor customer payments.
          </p>
        </div>

        <button
          onClick={() => {
            const headers = ["ID", "Customer", "Email", "Amount", "Status", "Date"];
            const rows = filteredTransactions.map((item) => [
              item.id,
              item.customer,
              item.email,
              item.amount,
              item.status,
              item.date,
            ]);

            const csv = [headers, ...rows]
              .map((row) =>
                row.map((value) => `"${value.replace(/"/g, '""')}"`).join(",")
              )
              .join("\n");

            const blob = new Blob([csv], {
              type: "text/csv;charset=utf-8;",
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "insightflow-transactions.csv";
            link.click();

            URL.revokeObjectURL(url);
          }}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search customer, email or ID..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <select
            value={status}
            onChange={(e) => handleStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Transaction ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Date</th>

                <th className="px-5 py-4">
                  <button
                    onClick={toggleSort}
                    className="flex items-center gap-2 font-semibold"
                  >
                    Amount
                    <ArrowUpDown size={14} />
                  </button>
                </th>

                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedTransactions.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {item.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {item.customer}
                    </p>
                    <p className="text-xs text-slate-400">
                      {item.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {item.date}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-slate-800 dark:text-white">
                    {item.amount}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {paginatedTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <p className="text-xs text-slate-500">
            Showing {filteredTransactions.length === 0 ? 0 : (safePage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(safePage * itemsPerPage, filteredTransactions.length)}
            {" of "}
            {filteredTransactions.length} transactions
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="text-sm text-slate-600 dark:text-slate-300">
              Page {safePage} of {totalPages}
            </span>

            <button
              disabled={safePage === totalPages || filteredTransactions.length === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
