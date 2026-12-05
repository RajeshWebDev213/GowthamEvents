const TESTIMONIALS = [
  { quote: "[CLIENT QUOTE: one or two lines about the event]", name: "[CLIENT NAME]", event: "Marriage" },
  { quote: "[CLIENT QUOTE: one or two lines about the event]", name: "[CLIENT NAME]", event: "Reception" },
  { quote: "[CLIENT QUOTE: one or two lines about the event]", name: "[CLIENT NAME]", event: "Birthday Function" },
];

export default function Testimonials() {
  return (
    <section className="section">
      <span className="label">Testimonials</span>
      <h2 className="mb-7 mt-2 text-3xl md:text-4xl">What our clients say</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure key={i} className="card m-0">
            <blockquote className="m-0 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-2 text-sm">
              <span className="font-semibold">{t.name}</span>
              <span className="text-gold-text"> &middot; {t.event}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}