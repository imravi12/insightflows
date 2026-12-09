
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
  createdAt: string;
}

export const initialProducts: Product[] = [
  {
    id: "PRD-1001",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    stock: 45,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Premium wireless headphones with clear sound.",
    createdAt: "2026-11-15",
  },
  {
    id: "PRD-1002",
    name: "Smart Watch",
    category: "Electronics",
    price: 129.99,
    stock: 8,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Smart watch with fitness tracking features.",
    createdAt: "2026-11-12",
  },
  {
    id: "PRD-1003",
    name: "Classic Backpack",
    category: "Accessories",
    price: 49.99,
    stock: 32,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Everyday backpack with spacious compartments.",
    createdAt: "2026-10-25",
  },
  {
    id: "PRD-1004",
    name: "Running Shoes",
    category: "Fashion",
    price: 74.50,
    stock: 0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Lightweight shoes for everyday running.",
    createdAt: "2026-10-18",
  },
  {
    id: "PRD-1005",
    name: "Desk Lamp",
    category: "Home",
    price: 35.00,
    stock: 21,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    description: "Modern desk lamp for your workspace.",
    createdAt: "2026-10-10",
  },
  {
    id: "PRD-1006",
    name: "Leather Wallet",
    category: "Accessories",
    price: 39.99,
    stock: 5,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
    description: "Minimal leather wallet with multiple card slots.",
    createdAt: "2026-09-28",
  },
  {
    id: "PRD-1007",
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 59.99,
    stock: 18,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    description: "Portable speaker with rich audio.",
    createdAt: "2026-09-20",
  },
];

export const productCategories = [
  "Electronics",
  "Fashion",
  "Accessories",
  "Home",
  "Other",
];
