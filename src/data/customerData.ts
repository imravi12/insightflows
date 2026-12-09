
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: "Active" | "Inactive";
  joinedDate: string;
}

export const initialCustomers: Customer[] = [
  {
    id: "CUS-1001",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    phone: "+1 202 555 0101",
    company: "TechVision",
    status: "Active",
    joinedDate: "2026-11-15",
  },
  {
    id: "CUS-1002",
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    phone: "+1 202 555 0102",
    company: "Creative Studio",
    status: "Active",
    joinedDate: "2026-10-20",
  },
  {
    id: "CUS-1003",
    name: "Lana Steiner",
    email: "lana@example.com",
    phone: "+1 202 555 0103",
    company: "Digital Labs",
    status: "Inactive",
    joinedDate: "2026-09-12",
  },
  {
    id: "CUS-1004",
    name: "Demi Wilkinson",
    email: "demi@example.com",
    phone: "+1 202 555 0104",
    company: "Pixel Agency",
    status: "Active",
    joinedDate: "2026-08-25",
  },
  {
    id: "CUS-1005",
    name: "Candice Wu",
    email: "candice@example.com",
    phone: "+1 202 555 0105",
    company: "Cloud Systems",
    status: "Active",
    joinedDate: "2026-07-18",
  },
  {
    id: "CUS-1006",
    name: "Alex Morgan",
    email: "alex@example.com",
    phone: "+1 202 555 0106",
    company: "NextGen Solutions",
    status: "Inactive",
    joinedDate: "2026-06-10",
  },
];
