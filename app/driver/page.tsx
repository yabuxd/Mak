"use client";

import Link from "next/link";
import { useState } from "react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { DRIVER_AVAILABLE, type DriverOrder } from "@/lib/mock-data";

type Screen = "available" | "details" | "map" | "complete";

export default function DriverPage() {
  const [screen, setScreen] = useState<Screen>("available");
  const [active, setActive] = useState<DriverOrder | null>(null);

  const titles: Record<Screen, string> = {
    available: "Available Orders",
    details: "Order Details",
    map: "Navigation",
    complete: "Complete",
  };

  return (
    <div className="min-h-screen bg-mak-charcoal px-3 py-6 sm:px-4 sm:py-10">
      <div className="mx-auto mb-6 max-w-lg text-center text-white sm:mb-8">
        <h1 className="font-display text-3xl sm:text-4xl">Driver App</h1>
        <p className="mt-2 text-sm text-white/70">
          Mobile-style mockup — accept, pick up, navigate, complete.
        </p>
        <Link href="/" className="mt-3 inline-block text-sm text-mak-red hover:underline">
          ← Back to site
        </Link>
      </div>

      <PhoneFrame title={titles[screen]}>
        {screen === "available" && (
          <div className="space-y-3 p-3 sm:p-4">
            {DRIVER_AVAILABLE.map((order) => (
              <div
                key={order.id}
                className="border border-black/10 bg-white p-4 shadow-sm"
              >
                <p className="font-semibold text-mak-black">{order.id}</p>
                <p className="mt-1 text-sm text-mak-muted">{order.address}</p>
                <p className="mt-1 text-xs font-medium text-mak-red">{order.distance}</p>
                <button
                  type="button"
                  className="mt-3 w-full rounded bg-mak-green py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  onClick={() => {
                    setActive(order);
                    setScreen("details");
                  }}
                >
                  Accept
                </button>
              </div>
            ))}
          </div>
        )}

        {screen === "details" && active && (
          <div className="flex min-h-[480px] flex-col p-4 sm:min-h-[520px]">
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mak-muted">
                  Customer
                </p>
                <p className="font-semibold">{active.customer}</p>
                <p className="text-sm text-mak-muted">{active.phone}</p>
                <p className="mt-1 break-words text-sm">{active.address}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mak-muted">
                  Items
                </p>
                <ul className="mt-2 space-y-1">
                  {active.items.map((item) => (
                    <li key={item.name} className="flex justify-between gap-2 text-sm">
                      <span className="min-w-0 truncate">
                        {item.qty}× {item.name}
                      </span>
                      <span className="shrink-0">{item.price * item.qty} ETB</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-black/10 pt-2 font-semibold">
                  <span>Total</span>
                  <span className="text-mak-red">{active.total} ETB</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded bg-mak-green py-3 text-sm font-semibold text-white"
              onClick={() => setScreen("map")}
            >
              Picked Up
            </button>
          </div>
        )}

        {screen === "map" && active && (
          <div className="flex min-h-[480px] flex-col sm:min-h-[520px]">
            <div className="relative flex-1 bg-gradient-to-br from-emerald-100 via-sky-100 to-amber-50">
              <div className="absolute inset-4 rounded-lg border-2 border-dashed border-mak-black/20 bg-white/40 p-3 sm:inset-6 sm:p-4">
                <p className="text-xs font-semibold uppercase text-mak-muted">
                  Map placeholder
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mak-red text-xs font-bold text-white">
                    You
                  </span>
                  <div className="h-0.5 flex-1 bg-mak-red/60" />
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mak-black text-[10px] font-bold text-white">
                    Dest
                  </span>
                </div>
                <p className="mt-8 text-center text-sm text-mak-charcoal">
                  Route to {active.address.split(",")[0]}
                </p>
                <p className="text-center text-xs text-mak-muted">{active.distance}</p>
              </div>
            </div>
            <div className="border-t border-black/10 bg-white p-4">
              <button
                type="button"
                className="w-full rounded bg-mak-red py-3 text-sm font-semibold text-white"
                onClick={() => setScreen("complete")}
              >
                Mark Delivered
              </button>
            </div>
          </div>
        )}

        {screen === "complete" && (
          <div className="flex min-h-[480px] flex-col items-center justify-center gap-4 p-6 text-center sm:min-h-[520px]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-mak-green text-white">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-display text-2xl text-mak-black sm:text-3xl">
              Delivered Successfully
            </h3>
            <p className="text-sm text-mak-muted">
              {active?.id} completed. Great work!
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded bg-mak-green py-3 text-sm font-semibold text-white"
              onClick={() => {
                setActive(null);
                setScreen("available");
              }}
            >
              Complete
            </button>
          </div>
        )}
      </PhoneFrame>
    </div>
  );
}
