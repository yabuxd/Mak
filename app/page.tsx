import Link from "next/link";
import { FeatureRow } from "@/components/FeatureRow";
import { Hero } from "@/components/Hero";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { StoreLocationCard } from "@/components/StoreLocationCard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoreLocationCard />
      <FeatureRow />
      <WhyChooseUs />
      <section className="bg-mak-black px-4 py-12 text-center text-white sm:py-14">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
          Ready to order?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/70 sm:text-base">
          Explore the full demo: customer menu, admin dashboard, and driver app.
        </p>
        <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
          <Link
            href="/menu"
            className="rounded bg-mak-red px-5 py-3 text-sm font-semibold transition hover:bg-mak-red-dark sm:py-2.5"
          >
            Order Now
          </Link>
          <Link
            href="/admin"
            className="rounded border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-mak-black sm:py-2.5"
          >
            Admin Demo
          </Link>
          <Link
            href="/driver"
            className="rounded border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-mak-black sm:py-2.5"
          >
            Driver Demo
          </Link>
          <Link
            href="/architecture"
            className="rounded border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-mak-black sm:py-2.5"
          >
            Architecture
          </Link>
        </div>
      </section>
    </>
  );
}
