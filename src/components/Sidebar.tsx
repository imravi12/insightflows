
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  Zap,
  FileText,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Transactions", path: "/transactions", icon: ShoppingCart },
  { name: "Products", path: "/products", icon: Package },
  { name: "Reports", path: "/reports", icon: FileText },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Zap size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            InsightFlow
          </h1>
          <p className="text-xs text-slate-500">Business Analytics</p>
        </div>
      </div>

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="flex-1 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-slate-200 pt-5 dark:border-slate-800">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <Settings size={19} />
          Settings
        </NavLink>

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
          <HelpCircle size={19} />
          Help & Support
        </button>

        <div className="mt-5 rounded-xl bg-indigo-50 p-4 dark:bg-slate-800">
          <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            Upgrade your plan
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Unlock more analytics features.
          </p>
          <button className="mt-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Explore plans →
          </button>
        </div>
      </div>
    </aside>
  );
}
