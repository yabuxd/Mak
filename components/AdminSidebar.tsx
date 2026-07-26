"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col bg-mak-black text-white md:min-h-screen md:w-60 md:shrink-0">
      <div className="border-b border-white/10 px-4 py-5">
        <p className="font-display text-xl tracking-wide">MAK Admin</p>
        <p className="text-xs text-white/50">Pizza &amp; Burger</p>
      </div>
      <nav className="flex flex-1 flex-row gap-1 overflow-x-auto px-2 py-3 md:flex-col md:overflow-visible">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`whitespace-nowrap rounded px-3 py-2 text-left text-sm transition ${
              active === item.id
                ? "bg-mak-red text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          className={`block rounded px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white ${
            pathname === "/" ? "" : ""
          }`}
        >
          Logout
        </Link>
      </div>
    </aside>
  );
}
