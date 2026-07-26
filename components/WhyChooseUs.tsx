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
    <section id="about" className="texture-dots bg-mak-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-10 max-w-lg">
          <p className="text-sm font-semibold uppercase tracking-widest text-mak-red">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-display text-4xl text-mak-black md:text-5xl">
            Built for flavor. Tuned for speed.
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <article
              key={r.title}
              className="border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-mak-red/40 hover:shadow-md"
            >
              <span className="font-display text-3xl text-mak-red">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl text-mak-black">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mak-muted">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
