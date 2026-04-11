export default function TestimonialCard({ quote, name, meta }) {
  return (
    <article className="rounded-xl2 border border-line bg-surface p-6 shadow-card">
      <p className="text-lg text-ink">“{quote}”</p>
      <footer className="mt-6">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted">{meta}</p>
      </footer>
    </article>
  );
}
