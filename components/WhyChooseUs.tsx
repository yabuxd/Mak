const REASONS = [
  {
    title: "Fresh Ingredients",
    text: "Local produce and dough made every morning.",
  },
  {
    title: "Fast Delivery",
    text: "Average delivery under 35 minutes in Bole.",
  },
  {
    title: "Best Price",
    text: "Honest ETB pricing with combo savings.",
  },
  {
    title: "Healthy & Safe",
    text: "Clean kitchen standards and sealed packaging.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="texture-dots scroll-mt-16 bg-mak-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="mb-8 max-w-lg sm:mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-mak-red">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-display text-3xl text-mak-black sm:text-4xl md:text-5xl">
            Built for flavor. Tuned for speed.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <article
              key={r.title}
              className="border border-black/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-mak-red/40 hover:shadow-md sm:p-6"
            >
              <span className="font-display text-2xl text-mak-red sm:text-3xl">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-xl text-mak-black sm:mt-3 sm:text-2xl">
                {r.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mak-muted">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
