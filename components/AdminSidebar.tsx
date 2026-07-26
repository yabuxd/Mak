"use client";

import Link from "next/link";

const ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "orders", label: "Orders" },
  { id: "menu", label: "Menu" },
  { id: "customers", label: "Customers" },
  { id: "deliveries", label: "Deliveries" },
  { id: "reports", label: "Reports" },
  { id: "settings", label: "Settings" },
];

export function AdminSidebar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="flex w-full flex-col bg-mak-black text-white md:min-h-screen md:w-60 md:shrink-0">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:block md:py-5">
        <div>
          <p className="font-display text-lg tracking-wide md:text-xl">MAK Admin</p>
          <p className="text-xs text-white/50">Pizza &amp; Burger</p>
        </div>
        <Link
          href="/"
          className="rounded px-2 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white md:hidden"
        >
          Logout
        </Link>
      </div>
      <nav className="-mx-0 flex gap-1 overflow-x-auto px-2 py-2 scrollbar-none md:flex-1 md:flex-col md:overflow-visible md:py-3">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`shrink-0 whitespace-nowrap rounded px-3 py-2 text-left text-sm transition ${
              active === item.id
                ? "bg-mak-red text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="hidden border-t border-white/10 p-3 md:block">
        <Link
          href="/"
          className="block rounded px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          Logout
        </Link>
      </div>
    </aside>
  );
}
