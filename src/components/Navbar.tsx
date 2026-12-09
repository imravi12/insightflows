
import { Bell, Sun, Moon, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useThemeStore } from "../store/themeStore";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/analytics": "Analytics",
  "/customers": "Customer Management",
  "/transactions": "Transactions",
  "/products": "Product Management",
  "/settings": "Settings",
};

export default function Navbar() {
  const { darkMode, toggleTheme } = useThemeStore();
  const location = useLocation();

  const title = pageTitles[location.pathname] || "InsightFlow";

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <button className="text-slate-500 md:hidden" aria-label="Open menu">
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          aria-label="Notifications"
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 dark:border-slate-700 dark:text-slate-300"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-slate-700 sm:pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
            RK
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Ravi Kumar
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
