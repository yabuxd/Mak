"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DELIVERY_FEE } from "@/lib/mock-data";
import { useCartStore, type PaymentMethod } from "@/store/cart";
import { useTrackStore } from "@/store/track";

const PAYMENTS: PaymentMethod[] = ["Cash on Delivery", "Telebirr", "Card"];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const address = useCartStore((s) => s.address);
  const paymentMethod = useCartStore((s) => s.paymentMethod);
  const setAddress = useCartStore((s) => s.setAddress);
  const setPaymentMethod = useCartStore((s) => s.setPaymentMethod);
  const placeOrder = useCartStore((s) => s.placeOrder);
  const subtotal = useCartStore((s) => s.subtotal());
  const total = useCartStore((s) => s.total());
  const setOrderId = useTrackStore((s) => s.setOrderId);

  const [editingAddress, setEditingAddress] = useState(false);
  const [draftAddress, setDraftAddress] = useState(address);

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    const id = placeOrder();
    setOrderId(id);
    router.push("/track");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-4xl">Checkout</h1>
        <p className="mt-3 text-mak-muted">Your cart is empty.</p>
        <Link
          href="/menu"
          className="mt-6 inline-flex rounded bg-mak-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-mak-red-dark"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:px-6">
      <h1 className="font-display text-4xl text-mak-black md:text-5xl">Checkout</h1>

      <section className="mt-8 border-b border-black/10 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-mak-muted">
            Delivery Address
          </h2>
          {!editingAddress && (
            <button
              type="button"
              className="text-sm font-semibold text-mak-red hover:underline"
              onClick={() => {
                setDraftAddress(address);
                setEditingAddress(true);
              }}
            >
              Change
            </button>
          )}
        </div>
        {editingAddress ? (
          <div className="mt-3 space-y-2">
            <input
              value={draftAddress}
              onChange={(e) => setDraftAddress(e.target.value)}
              className="w-full rounded border border-black/15 px-3 py-2 text-sm outline-none focus:border-mak-red"
            />
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded bg-mak-red px-3 py-1.5 text-sm font-semibold text-white"
                onClick={() => {
                  setAddress(draftAddress.trim() || address);
                  setEditingAddress(false);
                }}
              >
                Save
              </button>
              <button
                type="button"
                className="rounded border border-black/15 px-3 py-1.5 text-sm"
                onClick={() => setEditingAddress(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-mak-black">{address}</p>
        )}
      </section>

      <section className="border-b border-black/10 py-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-mak-muted">
          Payment Method
        </h2>
        <div className="mt-3 space-y-2">
          {PAYMENTS.map((method) => (
            <label
              key={method}
              className={`flex cursor-pointer items-center gap-3 rounded border px-3 py-3 transition ${
                paymentMethod === method
                  ? "border-mak-red bg-mak-red/5"
                  : "border-black/10 hover:border-black/25"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                className="accent-mak-red"
              />
              <span className="text-sm font-medium">{method}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="py-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-mak-muted">
          Order Summary
        </h2>
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b border-black/10 text-left text-mak-muted">
              <th className="py-2 font-medium">Item</th>
              <th className="py-2 font-medium">Qty</th>
              <th className="py-2 text-right font-medium">Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ product, quantity }) => (
              <tr key={product.id} className="border-b border-black/5">
                <td className="py-2">{product.name}</td>
                <td className="py-2">{quantity}</td>
                <td className="py-2 text-right">{product.price * quantity} ETB</td>
              </tr>
            ))}
            <tr className="border-b border-black/5">
              <td className="py-2 text-mak-muted" colSpan={2}>
                Delivery fee
              </td>
              <td className="py-2 text-right">{DELIVERY_FEE} ETB</td>
            </tr>
            <tr>
              <td className="py-3 font-semibold" colSpan={2}>
                Total
              </td>
              <td className="py-3 text-right font-semibold text-mak-red">
                {total} ETB
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-1 text-xs text-mak-muted">Subtotal {subtotal} ETB</p>
      </section>

      <button
        type="button"
        onClick={handlePlaceOrder}
        className="w-full rounded bg-mak-red py-3.5 text-sm font-semibold text-white transition hover:bg-mak-red-dark"
      >
        Place Order
      </button>
    </div>
  );
}
