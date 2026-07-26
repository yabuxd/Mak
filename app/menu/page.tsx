"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart";

export default function MenuPage() {
  const [category, setCategory] = useState<Category>("Pizza");
  const count = useCartStore((s) => s.itemCount());
  const pulse = useCartStore((s) => s.pulse);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const total = useCartStore((s) => s.total());

  const items = useMemo(
    () => PRODUCTS.filter((p) => p.category === category),
    [category]
  );

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:py-8 md:px-6 md:pb-8">
      <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6 sm:gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-3xl text-mak-black sm:text-4xl md:text-5xl">
            Menu
          </h1>
          <p className="mt-1 text-sm text-mak-muted">
            Pick a category and add to cart
          </p>
        </div>
        <button
          type="button"
          onClick={openDrawer}
          className={`hidden shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold transition hover:border-mak-red hover:text-mak-red sm:inline-flex ${
            pulse ? "animate-cart-pulse" : ""
          }`}
        >
          Cart{count > 0 ? ` (${count})` : ""}
        </button>
      </div>

      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:mb-6 sm:px-0">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              category === c
                ? "bg-mak-red text-white"
                : "bg-mak-cream text-mak-charcoal hover:bg-black/5"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-1 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {count > 0 && (
        <div className="safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 p-3 backdrop-blur sm:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className={`flex w-full items-center justify-between rounded bg-mak-red px-4 py-3.5 text-sm font-semibold text-white ${
              pulse ? "animate-cart-pulse" : ""
            }`}
          >
            <span>View Order ({count})</span>
            <span>{total} ETB</span>
          </button>
        </div>
      )}
    </div>
  );
}
