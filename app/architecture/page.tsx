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

export default function ArchitecturePage() {
  return (
    <div className="texture-dots bg-mak-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-mak-red">
          System Architecture
        </p>
        <h1 className="mt-2 font-display text-4xl text-mak-black md:text-6xl">
          How MAK is built
        </h1>
        <p className="mt-4 max-w-2xl text-mak-muted">
          This page summarizes the planned production stack. The live demo you are
          clicking through is a UI-only Next.js front end with mock data.
        </p>

        <div className="mt-10 overflow-x-auto rounded-xl border border-black/10 bg-white p-6 shadow-sm md:p-8">
          <div className="flex min-w-[640px] flex-col gap-3">
            {[
              "Web (Customer / Admin)  ·  Mobile (Customer / Driver)",
              "Next.js  ·  Flutter  ·  Tailwind CSS",
              "Node.js / Express REST API  ·  JWT",
              "PostgreSQL + Supabase  ·  Storage  ·  Realtime  ·  Firebase Push",
              "Payments · Maps · Notifications",
            ].map((row, i) => (
              <div
                key={row}
                className={`rounded border px-4 py-3 text-center text-sm font-medium ${
                  i === 2
                    ? "border-mak-red bg-mak-red text-white"
                    : "border-black/10 bg-mak-cream text-mak-charcoal"
                }`}
              >
                {row}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {LAYERS.map((layer) => (
            <div key={layer.title} className="border border-black/10 bg-white p-6">
              <h2 className="font-display text-2xl text-mak-black">{layer.title}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-mak-muted">
                {layer.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-mak-red">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/menu"
            className="rounded bg-mak-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-mak-red-dark"
          >
            Try ordering flow
          </Link>
          <Link
            href="/admin"
            className="rounded border border-black/15 px-5 py-2.5 text-sm font-semibold hover:border-mak-red hover:text-mak-red"
          >
            Open admin
          </Link>
          <Link
            href="/driver"
            className="rounded border border-black/15 px-5 py-2.5 text-sm font-semibold hover:border-mak-red hover:text-mak-red"
          >
            Open driver
          </Link>
        </div>
      </div>
    </div>
  );
}
