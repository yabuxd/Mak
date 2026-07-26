import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Hero() {
  return (
    <section className="hero-bg relative flex min-h-[100svh] items-end pb-16 pt-28 md:items-center md:pb-0 md:pt-0">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="max-w-xl text-white">
          <div className="animate-hero-rise mb-4">
            <Logo
              size="lg"
              className="[&_span]:text-white"
            />
          </div>
          <h1 className="animate-hero-rise-delay font-display text-5xl leading-none tracking-wide text-white md:text-7xl">
            Fresh. Tasty. Delivered.
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 max-w-md text-base text-white/85 md:text-lg">
            The best pizza &amp; burger in town, delivered to your door fast.
          </p>
          <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="rounded bg-mak-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-mak-red-dark hover:shadow-lg"
            >
              Order Now
            </Link>
            <Link
              href="/menu"
              className="rounded border border-white bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-mak-black"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
