import Link from "next/link";

const LAYERS = [
  {
    title: "Clients",
    items: ["Web App — Customer & Admin", "Mobile App — Customer & Driver"],
  },
  {
    title: "Frontend",
    items: ["Next.js (Web)", "Flutter (Mobile)", "Tailwind CSS", "Zustand / React Query"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST API", "JWT Auth"],
  },
  {
    title: "Data & Services",
    items: [
      "PostgreSQL (Supabase)",
      "Supabase Storage",
      "Realtime subscriptions",
      "Firebase Push",
      "Telebirr / CBE / Card",
      "Google Maps API",
    ],
  },
];

const STACK_ROWS = [
  "Web (Customer / Admin) · Mobile (Customer / Driver)",
  "Next.js · Flutter · Tailwind CSS",
  "Node.js / Express REST API · JWT",
  "PostgreSQL + Supabase · Storage · Realtime · Firebase Push",
  "Payments · Maps · Notifications",
];

export default function ArchitecturePage() {
  return (
    <div className="texture-dots bg-mak-cream">
      <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-mak-red">
          System Architecture
        </p>
        <h1 className="mt-2 font-display text-3xl text-mak-black sm:text-4xl md:text-6xl">
          How MAK is built
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-mak-muted sm:text-base">
          This page summarizes the planned production stack. The live demo you are
          clicking through is a UI-only Next.js front end with mock data.
        </p>

        <div className="mt-8 space-y-2 rounded-xl border border-black/10 bg-white p-4 shadow-sm sm:mt-10 sm:p-6 md:p-8">
          {STACK_ROWS.map((row, i) => (
            <div
              key={row}
              className={`rounded border px-3 py-3 text-center text-xs font-medium leading-snug sm:px-4 sm:text-sm ${
                i === 2
                  ? "border-mak-red bg-mak-red text-white"
                  : "border-black/10 bg-mak-cream text-mak-charcoal"
              }`}
            >
              {row}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
          {LAYERS.map((layer) => (
            <div key={layer.title} className="border border-black/10 bg-white p-5 sm:p-6">
              <h2 className="font-display text-xl text-mak-black sm:text-2xl">
                {layer.title}
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-mak-muted">
                {layer.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-mak-red">▸</span>
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
          <Link
            href="/menu"
            className="rounded bg-mak-red px-5 py-3 text-center text-sm font-semibold text-white hover:bg-mak-red-dark sm:py-2.5"
          >
            Try ordering flow
          </Link>
          <Link
            href="/admin"
            className="rounded border border-black/15 px-5 py-3 text-center text-sm font-semibold hover:border-mak-red hover:text-mak-red sm:py-2.5"
          >
            Open admin
          </Link>
          <Link
            href="/driver"
            className="rounded border border-black/15 px-5 py-3 text-center text-sm font-semibold hover:border-mak-red hover:text-mak-red sm:py-2.5"
          >
            Open driver
          </Link>
        </div>
      </div>
    </div>
  );
}
