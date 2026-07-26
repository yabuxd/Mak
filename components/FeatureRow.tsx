const FEATURES = [
  {
    title: "Easy Ordering",
    desc: "Tap, customize, and checkout in seconds.",
    icon: (
      <path d="M4 7h16M4 12h10M4 17h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ),
  },
  {
    title: "Fast Delivery",
    desc: "Hot meals at your door across Addis.",
    icon: (
      <>
        <path d="M3 17h2l2-8h9l2 5h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="19" r="1.5" fill="currentColor" />
        <circle cx="17" cy="19" r="1.5" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Fresh & Quality",
    desc: "Ingredients prepped daily in our kitchen.",
    icon: (
      <path d="M12 3c4 4 6 7 6 10a6 6 0 11-12 0c0-3 2-6 6-10z" stroke="currentColor" strokeWidth="2" fill="none" />
    ),
  },
  {
    title: "Secure Payment",
    desc: "Cash, Telebirr, or card — your choice.",
    icon: (
      <path d="M4 8h16v10H4V8zm0 3h16M8 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ),
  },
];

export function FeatureRow() {
  return (
    <section className="border-b border-black/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:gap-8 sm:py-12 md:grid-cols-4 md:px-6">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col items-start gap-2 sm:gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mak-red/10 text-mak-red sm:h-11 sm:w-11">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                {f.icon}
              </svg>
            </span>
            <h3 className="font-display text-lg text-mak-black sm:text-xl">{f.title}</h3>
            <p className="text-xs text-mak-muted sm:text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
