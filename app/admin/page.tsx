"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminSidebar } from "@/components/AdminSidebar";
import { StatusBadge } from "@/components/StatusBadge";
import {
  ADMIN_KPIS,
  ADMIN_ORDERS,
  TOP_SELLING,
} from "@/lib/mock-data";

export default function AdminPage() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f5] md:flex-row">
      <AdminSidebar active={active} onSelect={setActive} />

      <div className="flex-1 overflow-auto">
        <header className="flex items-center justify-between border-b border-black/10 bg-white px-4 py-4 md:px-8">
          <div>
            <h1 className="font-display text-2xl text-mak-black md:text-3xl">
              {active.charAt(0).toUpperCase() + active.slice(1)}
            </h1>
            <p className="text-xs text-mak-muted">MAK Pizza &amp; Burger · Demo</p>
          </div>
          <Link href="/" className="text-sm font-medium text-mak-red hover:underline">
            Back to site
          </Link>
        </header>

        <div className="p-4 md:p-8">
          {active === "dashboard" ? (
            <DashboardView />
          ) : (
            <PlaceholderView section={active} />
          )}
        </div>
      </div>
    </div>
  );
}

function DashboardView() {
  const kpis = [
    { label: "Today's Orders", value: String(ADMIN_KPIS.todaysOrders) },
    {
      label: "Today's Revenue",
      value: `${ADMIN_KPIS.todaysRevenue.toLocaleString()} ETB`,
    },
    { label: "Pending Orders", value: String(ADMIN_KPIS.pendingOrders) },
    {
      label: "Deliveries in Progress",
      value: String(ADMIN_KPIS.deliveriesInProgress),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="border border-black/10 bg-white p-5 transition hover:border-mak-red/30 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-mak-muted">
              {k.label}
            </p>
            <p className="mt-2 font-display text-3xl text-mak-black">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="overflow-hidden border border-black/10 bg-white xl:col-span-2">
          <div className="border-b border-black/10 px-5 py-4">
            <h2 className="font-display text-xl">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-mak-cream/80 text-mak-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Order ID</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {ADMIN_ORDERS.map((o) => (
                  <tr key={o.id} className="border-t border-black/5 hover:bg-mak-cream/40">
                    <td className="px-5 py-3 font-medium">{o.id}</td>
                    <td className="px-5 py-3">{o.customer}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-5 py-3">{o.total} ETB</td>
                    <td className="px-5 py-3 text-mak-muted">{o.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border border-black/10 bg-white">
          <div className="border-b border-black/10 px-5 py-4">
            <h2 className="font-display text-xl">Top Selling Items</h2>
          </div>
          <ol className="divide-y divide-black/5">
            {TOP_SELLING.map((item, i) => (
              <li key={item.name} className="flex items-center gap-3 px-5 py-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mak-red/10 font-display text-mak-red">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{item.name}</p>
                  <p className="text-xs text-mak-muted">{item.sold} sold</p>
                </div>
                <span className="text-sm font-semibold">{item.revenue.toLocaleString()}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function PlaceholderView({ section }: { section: string }) {
  return (
    <div className="border border-dashed border-black/20 bg-white p-10 text-center">
      <h2 className="font-display text-3xl capitalize">{section}</h2>
      <p className="mt-2 text-sm text-mak-muted">
        Demo placeholder — full {section} management ships with the production build.
      </p>
    </div>
  );
}
