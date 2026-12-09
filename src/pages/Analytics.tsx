
import { useMemo, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  Users,
  Wallet,
  Download,
} from "lucide-react";

// Revenue data
const analyticsData = {
  "7d": [
    { name: "Mon", revenue: 4200, expenses: 2100 },
    { name: "Tue", revenue: 5800, expenses: 2800 },
    { name: "Wed", revenue: 4900, expenses: 2400 },
    { name: "Thu", revenue: 7200, expenses: 3100 },
    { name: "Fri", revenue: 6500, expenses: 2900 },
    { name: "Sat", revenue: 8900, expenses: 3600 },
    { name: "Sun", revenue: 7800, expenses: 3300 },
  ],
  "30d": [
    { name: "Week 1", revenue: 18500, expenses: 9200 },
    { name: "Week 2", revenue: 22300, expenses: 10800 },
    { name: "Week 3", revenue: 19800, expenses: 9700 },
    { name: "Week 4", revenue: 28600, expenses: 13200 },
  ],
  "12m": [
    { name: "Jan", revenue: 18000, expenses: 9000 },
    { name: "Feb", revenue: 22000, expenses: 11000 },
    { name: "Mar", revenue: 19500, expenses: 9500 },
    { name: "Apr", revenue: 28000, expenses: 13000 },
    { name: "May", revenue: 25000, expenses: 12000 },
    { name: "Jun", revenue: 32000, expenses: 15000 },
    { name: "Jul", revenue: 29000, expenses: 14000 },
    { name: "Aug", revenue: 36000, expenses: 17000 },
    { name: "Sep", revenue: 33500, expenses: 16000 },
    { name: "Oct", revenue: 42000, expenses: 19000 },
    { name: "Nov", revenue: 39000, expenses: 18500 },
    { name: "Dec", revenue: 48294, expenses: 22000 },
  ],
};

const channelData = [
  { name: "Website", sales: 42000 },
  { name: "Mobile App", sales: 31000 },
  { name: "Marketplace", sales: 18500 },
  { name: "Social Media", sales: 12500 },
];

const categoryData = [
  { name: "Electronics", value: 42, color: "#6366f1" },
  { name: "Fashion", value: 25, color: "#14b8a6" },
  { name: "Accessories", value: 18, color: "#f59e0b" },
  { name: "Home", value: 15, color: "#ec4899" },
];

const metrics = [
  {
    title: "Total Revenue",
    value: "₹4,82,940",
    change: "+12.8%",
    positive: true,
    icon: IndianRupee,
    description: "Compared to previous period",
  },
  {
    title: "Total Expenses",
    value: "₹2,18,500",
    change: "+5.2%",
    positive: false,
    icon: Wallet,
    description: "Compared to previous period",
  },
  {
    title: "Total Orders",
    value: "1,249",
    change: "+8.4%",
    positive: true,
    icon: ShoppingCart,
    description: "Compared to previous period",
  },
  {
    title: "New Customers",
    value: "284",
    change: "+16.3%",
    positive: true,
    icon: Users,
    description: "Compared to previous period",
  },
];

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

export default function Analytics() {
  const [period, setPeriod] = useState<"7d" | "30d" | "12m">("12m");

  const chartData = analyticsData[period];

  const totals = useMemo(() => {
    const revenue = chartData.reduce(
      (sum, item) => sum + item.revenue,
      0
    );

    const expenses = chartData.reduce(
      (sum, item) => sum + item.expenses,
      0
    );

    return {
      revenue,
      expenses,
      profit: revenue - expenses,
    };
  }, [chartData]);

  const exportReport = () => {
    const headers = ["Period", "Revenue", "Expenses", "Profit"];

    const rows = chartData.map((item) => [
      item.name,
      item.revenue,
      item.expenses,
      item.revenue - item.expenses,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `insightflow-analytics-${period}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Analytics Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your business performance and growth.
          </p>
        </div>

        <button
          onClick={exportReport}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const ChangeIcon = metric.positive
            ? TrendingUp
            : TrendingDown;

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {metric.title}
                </p>

                <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
                {metric.value}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    metric.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-500"
                  }`}
                >
                  <ChangeIcon size={14} />
                  {metric.change}
                </span>

                <span className="text-xs text-slate-400">
                  {metric.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Revenue & Expenses
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Track your revenue and business expenses.
            </p>
          </div>

          <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {(["7d", "30d", "12m"] as const).map((value) => (
              <button
                key={value}
                onClick={() => setPeriod(value)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  period === value
                    ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {value === "7d"
                  ? "7 Days"
                  : value === "30d"
                    ? "30 Days"
                    : "12 Months"}
              </button>
            ))}
          </div>
        </div>

        {/* Revenue Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Revenue</p>
            <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(totals.revenue)}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Expenses</p>
            <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(totals.expenses)}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Profit</p>
            <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {formatCurrency(totals.profit)}
            </p>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#94a3b8"
                opacity={0.2}
              />

              <XAxis
                dataKey="name"
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tickFormatter={(value) => `₹${value / 1000}k`}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={55}
              />

              <Tooltip
                formatter={(value) => formatCurrency(Number(value))}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  fontSize: "12px",
                }}
              />

              <Legend />

              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366f1"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />

              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#14b8a6"
                strokeWidth={2}
                fill="url(#expenseGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Sales Channels */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Sales by Channel
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Revenue contribution from different channels.
            </p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={channelData}
                layout="vertical"
                margin={{ top: 0, right: 15, left: 15, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#94a3b8"
                  opacity={0.2}
                />

                <XAxis
                  type="number"
                  tickFormatter={(value) => `₹${value / 1000}k`}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={95}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                />

                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#6366f1"
                  radius={[0, 6, 6, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Sales by Category
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Percentage distribution across product categories.
            </p>
          </div>

          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="h-[250px] w-full sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={4}
                  >
                    {categoryData.map((item) => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => `${value}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full space-y-4 sm:w-1/2">
              {categoryData.map((category) => (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />

                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        {category.name}
                      </span>
                    </div>

                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {category.value}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${category.value}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Business Summary */}
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
        <h3 className="font-bold text-slate-900 dark:text-white">
          Business Performance Summary
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Your selected reporting period generated{" "}
          <strong>{formatCurrency(totals.revenue)}</strong> in revenue
          against expenses of{" "}
          <strong>{formatCurrency(totals.expenses)}</strong>.
          Your calculated profit is{" "}
          <strong className="text-emerald-600 dark:text-emerald-400">
            {formatCurrency(totals.profit)}
          </strong>
          . Use the channel and category breakdowns to understand
          where your sales are coming from.
        </p>
      </div>
    </div>
  );
}
