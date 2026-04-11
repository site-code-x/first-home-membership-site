export default function FeatureCard({ title, description, icon }) {
  return (
    <article className="rounded-xl3 border border-line bg-surface p-7 shadow-soft">
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand text-base font-semibold text-accentDark">{icon}</div>
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3">{description}</p>
    </article>
  );
}
