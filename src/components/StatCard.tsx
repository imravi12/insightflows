
import {
  DollarSign,
  Users,
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  type: string;
}

const icons: Record<string, typeof DollarSign> = {
  revenue: DollarSign,
  customers: Users,
  orders: ShoppingBag,
  conversion: TrendingUp,
};

export default function StatCard({
  title,
  value,
  change,
  description,
  type,
}: StatCardProps) {
  const Icon = icons[type] || TrendingUp;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        {value}
      </h3>

      <div className="mt-3 flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <ArrowUpRight size={14} />
          {change}
        </span>
        <span className="text-xs text-slate-400">{description}</span>
      </div>
    </div>
  );
}
