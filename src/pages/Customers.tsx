
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

import {
  initialCustomers,
  type Customer,
} from "../data/customerData";

const STORAGE_KEY = "insightflow_customers";
const STATUS_KEY = "insightflow_customer_status";
const PAGE_KEY = "insightflow_customer_page";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "Active" as Customer["status"],
};

export default function Customers() {
  // Customer data
  const [customers, setCustomers] = useState<Customer[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Customer[]) : initialCustomers;
    } catch {
      return initialCustomers;
    }
  });

  // Search
  const [search, setSearch] = useState("");

  // Persist status filter
  const [statusFilter, setStatusFilter] = useState(() => {
    const savedStatus = localStorage.getItem(STATUS_KEY);

    return savedStatus === "Active" || savedStatus === "Inactive"
      ? savedStatus
      : "All";
  });

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  // Persist current page
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = Number(localStorage.getItem(PAGE_KEY));

    return Number.isInteger(savedPage) && savedPage > 0
      ? savedPage
      : 1;
  });

  const itemsPerPage = 5;

  // Save customers
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  }, [customers]);

  // Save status filter
  useEffect(() => {
    localStorage.setItem(STATUS_KEY, statusFilter);
  }, [statusFilter]);

  // Save current page
  useEffect(() => {
    localStorage.setItem(PAGE_KEY, String(currentPage));
  }, [currentPage]);

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.company.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  // Correct page if filtering or deletion makes it invalid
  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const paginatedCustomers = filteredCustomers.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  // Statistics
  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCount = customers.length - activeCount;

  // Add customer
  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  // Edit customer
  const openEditModal = (customer: Customer) => {
    setEditingId(customer.id);

    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      status: customer.status,
    });

    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  // Submit form
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const normalizedEmail = form.email.trim().toLowerCase();

    const emailExists = customers.some(
      (customer) =>
        customer.email.toLowerCase() === normalizedEmail &&
        customer.id !== editingId
    );

    if (emailExists) {
      alert("A customer with this email already exists.");
      return;
    }

    if (editingId) {
      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === editingId
            ? {
                ...customer,
                ...form,
                name: form.name.trim(),
                email: normalizedEmail,
                phone: form.phone.trim(),
                company: form.company.trim(),
              }
            : customer
        )
      );
    } else {
      const newCustomer: Customer = {
        id: `CUS-${Date.now()}`,
        ...form,
        name: form.name.trim(),
        email: normalizedEmail,
        phone: form.phone.trim(),
        company: form.company.trim(),
        joinedDate: new Date().toISOString().slice(0, 10),
      };

      setCustomers((previous) => [newCustomer, ...previous]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // Delete customer
  const deleteCustomer = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    setCustomers((previous) =>
      previous.filter((customer) => customer.id !== id)
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Customers
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage your customer relationships and information.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat
          title="Total Customers"
          value={customers.length}
          icon={<Users size={20} />}
        />

        <Stat
          title="Active Customers"
          value={activeCount}
          icon={<UserCheck size={20} />}
        />

        <Stat
          title="Inactive Customers"
          value={inactiveCount}
          icon={<UserX size={20} />}
        />
      </div>

      {/* Customer Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              All Customers
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              View, add and manage customers.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search customers..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Company</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Joined Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                        {customer.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-white">
                          {customer.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                    {customer.company}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                    {customer.phone}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {customer.joinedDate}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(customer)}
                        aria-label={`Edit ${customer.name}`}
                        className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteCustomer(customer.id)}
                        aria-label={`Delete ${customer.name}`}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedCustomers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 dark:border-slate-800">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredCustomers.length === 0
              ? 0
              : (safePage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(
              safePage * itemsPerPage,
              filteredCustomers.length
            )}
            {" of "}
            {filteredCustomers.length} customers
          </p>

          <div className="flex items-center gap-3">
            <button
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 disabled:opacity-40 dark:border-slate-700"
            >
              Previous
            </button>

            <span className="text-sm text-slate-600 dark:text-slate-300">
              {safePage}/{totalPages}
            </span>

            <button
              disabled={safePage === totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 disabled:opacity-40 dark:border-slate-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {editingId ? "Edit Customer" : "Add New Customer"}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the customer's information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField
                label="Full Name"
                value={form.name}
                placeholder="Enter customer name"
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, name: value }))
                }
              />

              <FormField
                label="Email Address"
                value={form.email}
                placeholder="Enter email address"
                type="email"
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, email: value }))
                }
              />

              <FormField
                label="Phone Number"
                value={form.phone}
                placeholder="Enter phone number"
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, phone: value }))
                }
              />

              <FormField
                label="Company"
                value={form.company}
                placeholder="Enter company name"
                onChange={(value) =>
                  setForm((previous) => ({ ...previous, company: value }))
                }
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Customer Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      status: e.target.value as Customer["status"],
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  {editingId ? "Save Changes" : "Add Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Statistics Card
function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {title}
        </p>

        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

// Reusable Form Field
function FormField({
  label,
  value,
  placeholder,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>
  );
}
