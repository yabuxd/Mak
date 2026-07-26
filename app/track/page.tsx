"use client";

import Link from "next/link";
import { useEffect } from "react";
import { OrderStepper } from "@/components/OrderStepper";
import { useCartStore } from "@/store/cart";
import { useTrackStore } from "@/store/track";

export default function TrackPage() {
  const currentStep = useTrackStore((s) => s.currentStep);
  const orderId = useTrackStore((s) => s.orderId);
  const lastOrderId = useCartStore((s) => s.lastOrderId);
  const setOrderId = useTrackStore((s) => s.setOrderId);
  const advance = useTrackStore((s) => s.advance);
  const setStep = useTrackStore((s) => s.setStep);

  const displayId = orderId || lastOrderId || "ORD-1042";

  useEffect(() => {
    if (!orderId && lastOrderId) setOrderId(lastOrderId);
  }, [orderId, lastOrderId, setOrderId]);

  useEffect(() => {
    if (currentStep >= 4) return;
    const t = setTimeout(() => advance(), 2200);
    return () => clearTimeout(t);
  }, [currentStep, advance]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <div className="mb-10 text-center">
        <h1 className="font-display text-4xl text-mak-black md:text-5xl">Track Order</h1>
        <p className="mt-2 text-sm text-mak-muted">
          Live demo progress — steps advance automatically for the walkthrough.
        </p>
      </div>

      <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm md:p-10">
        <OrderStepper currentStep={currentStep} orderId={displayId} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setStep(0)}
          className="rounded border border-black/15 px-4 py-2 text-sm font-medium hover:border-mak-red hover:text-mak-red"
        >
          Restart Demo
        </button>
        <button
          type="button"
          onClick={advance}
          disabled={currentStep >= 4}
          className="rounded bg-mak-red px-4 py-2 text-sm font-semibold text-white hover:bg-mak-red-dark disabled:opacity-40"
        >
          Advance Step
        </button>
        <Link href="/menu" className="text-sm font-semibold text-mak-red hover:underline">
          Order again
        </Link>
      </div>
    </div>
  );
}
