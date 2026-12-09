
import {
  Download,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import { stats, transactions } from "../data/dashboardData";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Business Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your business performance and growth.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.type} {...stat} />
        ))}
      </div>

      {/* Analytics chart */}
      <RevenueChart />

      {/* Transactions */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Recent Transactions
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Track your latest customer payments.
            </p>
          </div>

          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4 font-semibold">Transaction</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {transaction.id}
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {transaction.customer}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {transaction.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {transaction.date}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {transaction.amount}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        transaction.status === "Completed"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : transaction.status === "Pending"
                          ? "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
                          : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      aria-label={`View ${transaction.id}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 dark:border-slate-800">
          <p className="text-xs text-slate-500">
            Showing 5 of 1,249 transactions
          </p>

          <button className="flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            See all transactions
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
