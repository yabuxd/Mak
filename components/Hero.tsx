import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Hero() {
  return (
    <section className="hero-bg relative flex min-h-[100svh] items-end pb-12 pt-24 sm:pb-16 sm:pt-28 md:items-center md:pb-0 md:pt-0">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="max-w-xl text-white">
          <div className="animate-hero-rise mb-3 sm:mb-4">
            <Logo size="lg" className="[&_span]:text-white" />
          </div>
          <h1 className="animate-hero-rise-delay font-display text-[2.75rem] leading-none tracking-wide text-white sm:text-6xl md:text-7xl">
            Fresh. Tasty. Delivered.
          </h1>
          <p className="animate-hero-rise-delay-2 mt-3 max-w-md text-sm text-white/85 sm:mt-4 sm:text-base md:text-lg">
            The best pizza &amp; burger in town, delivered to your door fast.
          </p>
          <div className="animate-hero-rise-delay-2 mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              href="/menu"
              className="rounded bg-mak-red px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-mak-red-dark hover:shadow-lg sm:py-3"
            >
              Order Now
            </Link>
            <Link
              href="/menu"
              className="rounded border border-white bg-white/10 px-6 py-3.5 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-mak-black sm:py-3"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
