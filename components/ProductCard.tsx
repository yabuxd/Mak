"use client";

import Image from "next/image";
import type { Product } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <article className="group flex gap-4 border-b border-black/10 py-4 transition hover:bg-mak-cream/60 sm:rounded-lg sm:border sm:p-4">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-mak-cream sm:h-28 sm:w-28">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="112px"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <h3 className="font-semibold text-mak-black">{product.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-mak-muted">{product.description}</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-display text-xl text-mak-red">{product.price} ETB</span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-mak-green text-lg font-bold text-white transition hover:scale-105 hover:brightness-110 sm:h-9 sm:w-9"
            aria-label={`Add ${product.name} to cart`}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
