"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCartStore } from "@/store/cart";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
  { href: "/track", label: "Track Order" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const count = useCartStore((s) => s.itemCount());
  const pulse = useCartStore((s) => s.pulse);
  const openDrawer = useCartStore((s) => s.openDrawer);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="safe-pt sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-4 md:px-6">
        <div className="min-w-0 flex-1">
          <Logo size="sm" />
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("#")[0]) &&
                  item.href !== "/";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-mak-red ${
                  active ? "text-mak-red" : "text-mak-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:border-mak-red hover:text-mak-red ${
              pulse ? "animate-cart-pulse" : ""
            }`}
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
              <path d="M6 6L5 3H2" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-mak-red px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <Link
            href="/menu"
            className="hidden rounded bg-mak-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-mak-red-dark md:inline-flex"
          >
            Order Now
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-black/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/10 bg-white px-3 py-3 sm:px-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-3 text-sm font-medium hover:bg-mak-cream hover:text-mak-red"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/menu"
              onClick={() => setOpen(false)}
              className="mt-1 rounded bg-mak-red px-3 py-3 text-center text-sm font-semibold text-white"
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
