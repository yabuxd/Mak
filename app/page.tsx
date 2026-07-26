import Link from "next/link";
import { FeatureRow } from "@/components/FeatureRow";
import { Hero } from "@/components/Hero";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureRow />
      <WhyChooseUs />
      <section className="bg-mak-black py-14 text-center text-white">
        <h2 className="font-display text-4xl md:text-5xl">Ready to order?</h2>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          Explore the full demo: customer menu, admin dashboard, and driver app.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/menu"
            className="rounded bg-mak-red px-5 py-2.5 text-sm font-semibold transition hover:bg-mak-red-dark"
          >
            Order Now
          </Link>
          <Link
            href="/admin"
            className="rounded border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-mak-black"
          >
            Admin Demo
          </Link>
          <Link
            href="/driver"
            className="rounded border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-mak-black"
          >
            Driver Demo
          </Link>
          <Link
            href="/architecture"
            className="rounded border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-mak-black"
          >
            Architecture
          </Link>
        </div>
      </section>
    </>
  );
}
