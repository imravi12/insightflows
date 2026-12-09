
import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Package,
  Boxes,
  AlertTriangle,
  IndianRupee,
  Image as ImageIcon,
} from "lucide-react";

import {
  initialProducts,
  productCategories,
  type Product,
} from "../data/productData";

const STORAGE_KEY = "insightflow_products";
const CATEGORY_KEY = "insightflow_product_category";
const PAGE_KEY = "insightflow_product_page";

const emptyForm = {
  name: "",
  category: "Electronics",
  price: "",
  stock: "",
  image: "",
  description: "",
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Product[]) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] = useState(() => {
    const saved = localStorage.getItem(CATEGORY_KEY);
    return saved || "All";
  });

  const [currentPage, setCurrentPage] = useState(() => {
    const saved = Number(localStorage.getItem(PAGE_KEY));
    return Number.isInteger(saved) && saved > 0 ? saved : 1;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const itemsPerPage = 5;

  // Persist products
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  // Persist category filter
  useEffect(() => {
    localStorage.setItem(CATEGORY_KEY, categoryFilter);
  }, [categoryFilter]);

  // Persist pagination
  useEffect(() => {
    localStorage.setItem(PAGE_KEY, String(currentPage));
  }, [currentPage]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.id.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  // Inventory statistics
  const totalUnits = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  ).length;

  const inventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  // Open add modal
  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (product: Product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
      description: product.description,
    });

    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  // Save product
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!Number.isFinite(price) || price < 0) {
      alert("Please enter a valid product price.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      alert("Stock must be a whole number greater than or equal to zero.");
      return;
    }

    const normalizedName = form.name.trim();

    const duplicateProduct = products.some(
      (product) =>
        product.name.toLowerCase() === normalizedName.toLowerCase() &&
        product.id !== editingId
    );

    if (duplicateProduct) {
      alert("A product with this name already exists.");
      return;
    }

    if (editingId) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? {
                ...product,
                name: normalizedName,
                category: form.category,
                price,
                stock,
                image: form.image.trim(),
                description: form.description.trim(),
              }
            : product
        )
      );
    } else {
      const newProduct: Product = {
        id: `PRD-${Date.now()}`,
        name: normalizedName,
        category: form.category,
        price,
        stock,
        image: form.image.trim(),
        description: form.description.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setProducts((previous) => [newProduct, ...previous]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // Delete product
  const deleteProduct = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Products
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage your products, pricing and inventory.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Total Products"
          value={products.length.toString()}
          icon={<Package size={20} />}
        />

        <Stat
          title="Total Stock Units"
          value={totalUnits.toLocaleString()}
          icon={<Boxes size={20} />}
        />

        <Stat
          title="Low Stock Products"
          value={lowStockCount.toString()}
          icon={<AlertTriangle size={20} />}
        />

        <Stat
          title="Inventory Value"
          value={`₹${inventoryValue.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          })}`}
          icon={<IndianRupee size={20} />}
        />
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              All Products
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              View and manage your product inventory.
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
                placeholder="Search products..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="All">All Categories</option>
              {productCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedProducts.map((product) => {
                const stockStatus =
                  product.stock === 0
                    ? "Out of Stock"
                    : product.stock <= 10
                      ? "Low Stock"
                      : "In Stock";

                return (
                  <tr
                    key={product.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            className="h-12 w-12 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                            <ImageIcon size={20} />
                          </div>
                        )}

                        <div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-white">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {product.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {product.category}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      ₹{product.price.toFixed(2)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {product.stock}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.stock === 0
                            ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                            : product.stock <= 10
                              ? "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
                              : "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                        }`}
                      >
                        {stockStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {paginatedProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No products found.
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
            {filteredProducts.length === 0
              ? 0
              : (safePage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(
              safePage * itemsPerPage,
              filteredProducts.length
            )}
            {" of "}
            {filteredProducts.length} products
          </p>

          <div className="flex items-center gap-3">
            <button
              disabled={safePage === 1}
              onClick={() =>
                setCurrentPage((p) => Math.max(1, p - 1))
              }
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
                  {editingId ? "Edit Product" : "Add New Product"}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the product information below.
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
                label="Product Name"
                value={form.name}
                placeholder="Enter product name"
                onChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    name: value,
                  }))
                }
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Category
                </label>

                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      category: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {productCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  label="Price (₹)"
                  value={form.price}
                  placeholder="0.00"
                  type="number"
                  onChange={(value) =>
                    setForm((previous) => ({
                      ...previous,
                      price: value,
                    }))
                  }
                />

                <FormField
                  label="Stock Quantity"
                  value={form.stock}
                  placeholder="0"
                  type="number"
                  onChange={(value) =>
                    setForm((previous) => ({
                      ...previous,
                      stock: value,
                    }))
                  }
                />
              </div>

              <div>
                <FormField
                  label="Product Image URL"
                  value={form.image}
                  placeholder="https://example.com/product.jpg"
                  onChange={(value) =>
                    setForm((previous) => ({
                      ...previous,
                      image: value,
                    }))
                  }
                />

                {form.image.trim() && (
                  <div className="mt-3">
                    <p className="mb-2 text-xs text-slate-500">
                      Image Preview
                    </p>
                    <img
                      src={form.image}
                      alt="Product preview"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      onLoad={(e) => {
                        e.currentTarget.style.display = "block";
                      }}
                      className="h-28 w-28 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Description
                </label>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Write a short product description..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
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
                  {editingId ? "Save Changes" : "Add Product"}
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
  value: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {title}
        </p>

        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>
      </div>

      <p className="mt-4 break-words text-2xl font-bold text-slate-900 dark:text-white">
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
        min={type === "number" ? 0 : undefined}
        step={type === "number" ? "any" : undefined}
        required
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>
  );
}
