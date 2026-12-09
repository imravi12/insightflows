
import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Building2,
  Bell,
  Save,
  CheckCircle2,
} from "lucide-react";

const STORAGE_KEY = "insightflow_settings";

interface SettingsData {
  fullName: string;
  email: string;
  company: string;
  currency: string;
  timezone: string;
  emailNotifications: boolean;
  orderNotifications: boolean;
  marketingNotifications: boolean;
}

const defaultSettings: SettingsData = {
  fullName: "Admin User",
  email: "admin@insightflow.com",
  company: "InsightFlow Inc.",
  currency: "INR",
  timezone: "Asia/Kolkata",
  emailNotifications: true,
  orderNotifications: true,
  marketingNotifications: false,
};

function loadSettings(): SettingsData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      return { ...defaultSettings, ...JSON.parse(saved) };
    }
  } catch {
    // Use default settings if stored data is invalid.
  }

  return defaultSettings;
}

export default function Settings() {
  const [settings, setSettings] = useState<SettingsData>(loadSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;

    const timer = window.setTimeout(() => setSaved(false), 2500);
    return () => window.clearTimeout(timer);
  }, [saved]);

  const updateField = <K extends keyof SettingsData>(
    key: K,
    value: SettingsData[K]
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-500/20";

  return (
    <div className="space-y-6 text-slate-900 dark:text-white">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon className="text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-2xl font-bold">Settings</h1>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your account, business and application preferences.
          </p>
        </div>

        <button
          onClick={saveSettings}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
          <CheckCircle2 size={18} />
          Settings saved successfully!
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-3">
          {[
            { icon: User, title: "Account Profile", description: "Personal details" },
            { icon: Building2, title: "Business Information", description: "Company preferences" },
            { icon: Bell, title: "Notifications", description: "Alert preferences" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="rounded-lg bg-indigo-50 p-3 dark:bg-indigo-500/10">
                  <Icon size={20} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-6 xl:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <User className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h2 className="font-bold">Account Profile</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Update your personal information.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Full Name
                <input
                  className={inputClass}
                  value={settings.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Enter your name"
                />
              </label>

              <label className="text-sm font-medium">
                Email Address
                <input
                  type="email"
                  className={inputClass}
                  value={settings.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="Enter your email"
                />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <Building2 className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h2 className="font-bold">Business Information</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Configure your business preferences.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Company Name
                <input
                  className={inputClass}
                  value={settings.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  placeholder="Enter company name"
                />
              </label>

              <label className="text-sm font-medium">
                Currency
                <select
                  className={inputClass}
                  value={settings.currency}
                  onChange={(e) => updateField("currency", e.target.value)}
                >
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                </select>
              </label>

              <label className="text-sm font-medium sm:col-span-2">
                Time Zone
                <select
                  className={inputClass}
                  value={settings.timezone}
                  onChange={(e) => updateField("timezone", e.target.value)}
                >
                  <option value="Asia/Kolkata">India Standard Time</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="Europe/London">London Time</option>
                </select>
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <Bell className="text-indigo-600 dark:text-indigo-400" />
              <div>
                <h2 className="font-bold">Notifications</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Choose which notifications you want to receive.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  key: "emailNotifications" as const,
                  title: "Email Notifications",
                  description: "Receive important updates through email.",
                },
                {
                  key: "orderNotifications" as const,
                  title: "Order Notifications",
                  description: "Get notified about new orders and transactions.",
                },
                {
                  key: "marketingNotifications" as const,
                  title: "Product Updates",
                  description: "Receive news about features and improvements.",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => updateField(item.key, e.target.checked)}
                    className="h-5 w-5 accent-indigo-600"
                  />
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
