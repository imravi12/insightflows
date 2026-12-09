
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useThemeStore } from "../store/themeStore";

export default function DashboardLayout() {
  const { darkMode } = useThemeStore();

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "dark bg-slate-950" : "bg-slate-50"
      }`}
    >
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="min-w-0 flex-1">
          <Navbar />

          <main className="min-h-[calc(100vh-140px)] p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>

          <footer className="border-t border-slate-200 px-8 py-5 text-center text-xs text-slate-400 dark:border-slate-800">
            © 2026 InsightFlow. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
