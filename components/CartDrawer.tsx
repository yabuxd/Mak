"use client";

import Image from "next/image";
import Link from "next/link";
import { DELIVERY_FEE } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart";

export function CartDrawer() {
  const open = useCartStore((s) => s.drawerOpen);
  const onClose = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const count = useCartStore((s) => s.itemCount());
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());
  const total = useCartStore((s) => s.total());

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close cart"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
          <h2 className="font-display text-2xl">
            Your Order{count > 0 ? ` (${count})` : ""}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-mak-muted hover:text-mak-red"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <p className="text-sm text-mak-muted">
                Your cart is empty. Add something tasty.
              </p>
              <Link
                href="/menu"
                onClick={onClose}
                className="rounded bg-mak-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-mak-red-dark"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3 border-b border-black/5 pb-4 last:border-0"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-mak-cream">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate font-medium">{product.name}</p>
                      <span className="shrink-0 text-sm font-semibold">
                        {product.price * quantity} ETB
                      </span>
                    </div>
                    <p className="text-sm text-mak-muted">{product.price} ETB each</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="h-7 w-7 rounded border border-black/15 transition hover:border-mak-red hover:text-mak-red"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease ${product.name}`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{quantity}</span>
                      <button
                        type="button"
                        className="h-7 w-7 rounded border border-black/15 transition hover:border-mak-red hover:text-mak-red"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label={`Increase ${product.name}`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="ml-2 text-xs text-mak-red hover:underline"
                        onClick={() => removeItem(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-black/10 px-4 py-4">
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-mak-muted">Subtotal</span>
            <span>{subtotal} ETB</span>
          </div>
          <div className="mb-3 flex justify-between text-sm">
            <span className="text-mak-muted">Delivery</span>
            <span>{items.length ? DELIVERY_FEE : 0} ETB</span>
          </div>
          <div className="mb-4 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-mak-red">{total} ETB</span>
          </div>
          <Link
            href="/checkout"
            onClick={onClose}
            className={`block w-full rounded bg-mak-red py-3 text-center text-sm font-semibold text-white transition hover:bg-mak-red-dark ${
              items.length === 0 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Go to Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
