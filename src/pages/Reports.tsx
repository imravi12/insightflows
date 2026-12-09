
import { useMemo, useState } from "react";
import {
  FileText,
  IndianRupee,
  ShoppingCart,
  Users,
  Package,
  Download,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

type Period = "7d" | "30d" | "12m";

const reportData: Record<
  Period,
  {
    revenue: number;
    orders: number;
    customers: number;
    products: number;
    previousRevenue: number;
    monthly: { month: string; revenue: number; orders: number }[];
  }
> = {
  "7d": {
    revenue: 84500,
    orders: 128,
    customers: 42,
    products: 18,
    previousRevenue: 72300,
    monthly: [
      { month: "Mon", revenue: 9500, orders: 15 },
      { month: "Tue", revenue: 12000, orders: 18 },
      { month: "Wed", revenue: 10500, orders: 16 },
      { month: "Thu", revenue: 14500, orders: 21 },
      { month: "Fri", revenue: 11000, orders: 17 },
      { month: "Sat", revenue: 16000, orders: 24 },
      { month: "Sun", revenue: 11000, orders: 17 },
    ],
  },
  "30d": {
    revenue: 342500,
    orders: 512,
    customers: 186,
    products: 64,
    previousRevenue: 298000,
    monthly: [
      { month: "Week 1", revenue: 72000, orders: 105 },
      { month: "Week 2", revenue: 81000, orders: 124 },
      { month: "Week 3", revenue: 92000, orders: 137 },
      { month: "Week 4", revenue: 97500, orders: 146 },
    ],
  },
  "12m": {
    revenue: 4250000,
    orders: 6240,
    customers: 1850,
    products: 420,
    previousRevenue: 3680000,
    monthly: [
      { month: "Jan", revenue: 280000, orders: 410 },
      { month: "Feb", revenue: 310000, orders: 455 },
      { month: "Mar", revenue: 295000, orders: 430 },
      { month: "Apr", revenue: 340000, orders: 490 },
      { month: "May", revenue: 325000, orders: 475 },
      { month: "Jun", revenue: 365000, orders: 520 },
      { month: "Jul", revenue: 350000, orders: 510 },
      { month: "Aug", revenue: 380000, orders: 550 },
      { month: "Sep", revenue: 360000, orders: 525 },
      { month: "Oct", revenue: 405000, orders: 590 },
      { month: "Nov", revenue: 410000, orders: 610 },
      { month: "Dec", revenue: 430000, orders: 675 },
    ],
  },
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatNumber = (number: number) =>
  new Intl.NumberFormat("en-IN").format(number);

export default function Reports() {
  const [period, setPeriod] = useState<Period>("30d");
  const [reportType, setReportType] = useState("All Reports");

  const data = reportData[period];

  const growth = useMemo(
    () =>
      ((data.revenue - data.previousRevenue) / data.previousRevenue) * 100,
    [data]
  );

  const reportRows = useMemo(
    () =>
      data.monthly.filter((item) => {
        if (reportType === "Revenue Report") return item.revenue > 0;
        if (reportType === "Orders Report") return item.orders > 0;
        return true;
      }),
    [data, reportType]
  );

  const downloadCSV = () => {
    const rows = [
      ["Period", "Revenue (INR)", "Orders"],
      ...reportRows.map((item) => [
        item.month,
        String(item.revenue),
        String(item.orders),
      ]),
      [],
      ["Total Revenue", String(data.revenue), ""],
      ["Total Orders", String(data.orders), ""],
      ["Customers", String(data.customers), ""],
      ["Products", String(data.products), ""],
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `insightflow-report-${period}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const metrics = [
    {
      title: "Total Revenue",
      value: formatCurrency(data.revenue),
      change: `${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`,
      icon: IndianRupee,
      iconBg: "bg-indigo-100 dark:bg-indigo-500/10",
      iconColor: "text-indigo-600 dark:text-indigo-400",
    },
    {
      title: "Total Orders",
      value: formatNumber(data.orders),
      change: "Completed orders",
      icon: ShoppingCart,
      iconBg: "bg-blue-100 dark:bg-blue-500/10",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Customers",
      value: formatNumber(data.customers),
      change: "Active customers",
      icon: Users,
      iconBg: "bg-emerald-100 dark:bg-emerald-500/10",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Products",
      value: formatNumber(data.products),
      change: "Products sold",
      icon: Package,
      iconBg: "bg-orange-100 dark:bg-orange-500/10",
      iconColor: "text-orange-600 dark:text-orange-400",
    },
  ];

  return (
    <div className="space-y-6 text-slate-900 dark:text-white">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-2xl font-bold">Reports</h1>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review your business performance and export reports.
          </p>
        </div>

        <button
          onClick={downloadCSV}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 dark:shadow-none"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <CalendarDays size={18} />
          Report period
        </div>

        <div className="flex flex-wrap gap-2">
          {(["7d", "30d", "12m"] as Period[]).map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                period === item
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {item === "7d"
                ? "Last 7 days"
                : item === "30d"
                  ? "Last 30 days"
                  : "Last 12 months"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {metric.title}
                </p>
                <div className={`rounded-xl p-3 ${metric.iconBg}`}>
                  <Icon size={20} className={metric.iconColor} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold">{metric.value}</h2>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {metric.title === "Total Revenue" ? (
                  <span className="font-semibold text-emerald-600">
                    {metric.change} vs previous period
                  </span>
                ) : (
                  metric.change
                )}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold">Performance Report</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Revenue and order performance over time
              </p>
            </div>

            <select
              value={reportType}
              onChange={(event) => setReportType(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option>All Reports</option>
              <option>Revenue Report</option>
              <option>Orders Report</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-400 dark:border-slate-800">
                  <th className="pb-3 pr-4">Period</th>
                  <th className="pb-3 pr-4">Revenue</th>
                  <th className="pb-3 text-right">Orders</th>
                </tr>
              </thead>
              <tbody>
                {reportRows.map((item) => (
                  <tr
                    key={item.month}
                    className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                  >
                    <td className="py-4 pr-4 font-medium">{item.month}</td>
                    <td className="py-4 pr-4 text-slate-600 dark:text-slate-300">
                      {formatCurrency(item.revenue)}
                    </td>
                    <td className="py-4 text-right text-slate-600 dark:text-slate-300">
                      {formatNumber(item.orders)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center gap-2">
            <TrendingUp className="text-emerald-500" size={20} />
            <h2 className="font-bold">Business Overview</h2>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Revenue growth
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-600">
                {growth >= 0 ? "+" : ""}
                {growth.toFixed(1)}%
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Average order value
              </p>
              <p className="mt-1 text-xl font-bold">
                {formatCurrency(data.revenue / data.orders)}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Revenue per customer
              </p>
              <p className="mt-1 text-xl font-bold">
                {formatCurrency(data.revenue / data.customers)}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Performance insight
              </p>
              <p className="mt-1 text-xs leading-5 text-emerald-700/80 dark:text-emerald-300">
                {growth >= 0
                  ? "Revenue is growing compared with the previous period. Keep monitoring sales and customer activity."
                  : "Revenue is lower than the previous period. Review sales trends and customer engagement."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-bold">Report information</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          This version uses sample analytics data to demonstrate report
          filtering, performance summaries, and CSV export. It is not yet
          connected to live transaction, customer, or product records.
        </p>
      </div>
    </div>
  );
}
