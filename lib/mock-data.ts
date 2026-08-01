export type Category = "Pizza" | "Burger" | "Drinks" | "Combo";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
};

export type OrderStatus =
  | "Pending"
  | "Accepted"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type MockOrder = {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
  time: string;
};

export type DriverOrder = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  distance: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
};

export const STORE_LOCATION = {
  name: "Mak Pizza & Burger",
  branch: "Kality Gebriel | ቃሊቲ ገብርኤል",
  fullName: "Mak Pizza & Burger | Kality Gebriel | ማክ ፒዛና በርገር | ቃሊቲ ገብርኤል",
  rating: 4.3,
  reviewCount: 12,
  reviewsText: "4.3 (12 Google ክለሣዎች)",
  priceRange: "ብር 800–1,000",
  category: "ምግብ ቤት",
  plusCode: "WQ58+WCR",
  address: "WQ58+WCR, አዲስ አበባ",
  eta: "23 ደቂቃ",
  status: "ተዘግቷል · ጥዋት 9 ሰኞ ላይ ይከፈታል",
  priceReportedCount: 3,
};

export const DELIVERY_FEE = 20;

export const CATEGORIES: Category[] = ["Pizza", "Burger", "Drinks", "Combo"];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Cheese Pizza",
    description: "Mozzarella, tomato sauce, oregano",
    price: 150,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
  },
  {
    id: "p2",
    name: "Chicken Pizza",
    description: "Grilled chicken, peppers, mozzarella",
    price: 180,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  },
  {
    id: "p3",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with extra cheese",
    price: 170,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
  },
  {
    id: "b1",
    name: "Special Burger",
    description: "Double patty, cheese, special sauce",
    price: 120,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
  {
    id: "b2",
    name: "Veggie Burger",
    description: "Plant patty, fresh salad, tomato",
    price: 110,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80",
  },
  {
    id: "b3",
    name: "Chicken Burger",
    description: "Crispy chicken, mayo, lettuce",
    price: 115,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80",
  },
  {
    id: "d1",
    name: "Coca-Cola",
    description: "Chilled 330ml can",
    price: 35,
    category: "Drinks",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&q=80",
  },
  {
    id: "d2",
    name: "Fresh Juice",
    description: "Orange & mango blend",
    price: 55,
    category: "Drinks",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80",
  },
  {
    id: "c1",
    name: "Pizza + Drink Combo",
    description: "Any medium pizza with a soft drink",
    price: 175,
    category: "Combo",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
  },
  {
    id: "c2",
    name: "Burger Meal Combo",
    description: "Burger, fries, and a drink",
    price: 160,
    category: "Combo",
    image:
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80",
  },
];

export const ADMIN_ORDERS: MockOrder[] = [
  { id: "ORD-1042", customer: "Abebe T.", status: "Pending", total: 290, time: "2 min ago" },
  { id: "ORD-1041", customer: "Sara M.", status: "Accepted", total: 340, time: "8 min ago" },
  { id: "ORD-1040", customer: "Dawit K.", status: "Preparing", total: 210, time: "15 min ago" },
  { id: "ORD-1039", customer: "Hanna L.", status: "Out for Delivery", total: 275, time: "22 min ago" },
  { id: "ORD-1038", customer: "Yonas B.", status: "Delivered", total: 190, time: "45 min ago" },
  { id: "ORD-1037", customer: "Meron A.", status: "Cancelled", total: 150, time: "1 hr ago" },
];

export const TOP_SELLING = [
  { name: "Cheese Pizza", sold: 48, revenue: 7200 },
  { name: "Special Burger", sold: 41, revenue: 4920 },
  { name: "Chicken Pizza", sold: 36, revenue: 6480 },
  { name: "Burger Meal Combo", sold: 29, revenue: 4640 },
];

export const ADMIN_KPIS = {
  todaysOrders: 32,
  todaysRevenue: 12450,
  pendingOrders: 8,
  deliveriesInProgress: 6,
};

export const DRIVER_AVAILABLE: DriverOrder[] = [
  {
    id: "ORD-1042",
    customer: "Abebe Tekle",
    phone: "+251 911 234 567",
    address: "Bole Road, near Edna Mall, Addis Ababa",
    distance: "2.5 km away",
    items: [
      { name: "Cheese Pizza", qty: 1, price: 150 },
      { name: "Special Burger", qty: 1, price: 120 },
    ],
    total: 290,
  },
  {
    id: "ORD-1039",
    customer: "Hanna Lemma",
    phone: "+251 922 345 678",
    address: "CMC, Atlas Hotel area, Addis Ababa",
    distance: "3.8 km away",
    items: [
      { name: "Chicken Pizza", qty: 1, price: 180 },
      { name: "Coca-Cola", qty: 2, price: 35 },
    ],
    total: 275,
  },
];

export const TRACK_STEPS = [
  "Order Placed",
  "Accepted",
  "Preparing",
  "Out for Delivery",
  "Delivered",
] as const;

export type TrackStep = (typeof TRACK_STEPS)[number];
