"use client";

import { useMemo, useState } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart";

export default function MenuPage() {
  const [category, setCategory] = useState<Category>("Pizza");
  const [cartOpen, setCartOpen] = useState(false);
  const count = useCartStore((s) => s.itemCount());
  const pulse = useCartStore((s) => s.pulse);

  const items = useMemo(
    () => PRODUCTS.filter((p) => p.category === category),
    [category]
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-mak-black md:text-5xl">Menu</h1>
          <p className="mt-1 text-sm text-mak-muted">Pick a category and add to cart</p>
        </div>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className={`relative rounded-full border border-black/10 px-4 py-2 text-sm font-semibold transition hover:border-mak-red hover:text-mak-red ${
            pulse ? "animate-cart-pulse" : ""
          }`}
        >
          Cart{count > 0 ? ` (${count})` : ""}
        </button>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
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

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
