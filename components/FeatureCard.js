export default function FeatureCard({ title, description, icon }) {
  return (
    <article className="rounded-xl2 border border-line bg-surface p-6 shadow-card">
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sageSoft text-sage">{icon}</div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-muted">{description}</p>
    </article>
  );
}
