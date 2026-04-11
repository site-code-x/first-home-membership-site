import CTAButton from './CTAButton';

export default function PricingCard({ name, price, detail, features, highlighted = false }) {
  return (
    <article className={`flex h-full flex-col rounded-xl3 border p-7 shadow-soft ${highlighted ? 'border-accent bg-sand' : 'border-line bg-surface'}`}>
      <h3 className="text-2xl font-semibold">{name}</h3>
      <p className="mt-3 text-4xl font-semibold text-ink">{price}</p>
      <p className="mt-2 text-sm">{detail}</p>
      <ul className="mt-6 space-y-3">
        {features.map((item) => (
          <li key={item} className="flex gap-2"><span className="mt-1 text-accentDark">•</span><span>{item}</span></li>
        ))}
      </ul>
      <CTAButton href="/contact" className="mt-8 w-full" variant={highlighted ? 'primary' : 'secondary'}>Choose Plan</CTAButton>
    <article
      className={`flex h-full flex-col rounded-xl2 border p-7 shadow-card ${
        highlighted ? 'border-sage bg-sageSoft/40' : 'border-line bg-surface'
      }`}
    >
      <h3 className="text-2xl font-semibold">{name}</h3>
      <p className="mt-3 text-4xl font-semibold">{price}</p>
      <p className="mt-2 text-sm text-muted">{detail}</p>
      <ul className="mt-6 space-y-3 text-muted">
        {features.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1 text-sage">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <CTAButton href="/contact" className="mt-8 w-full" variant={highlighted ? 'primary' : 'secondary'}>
        Choose Plan
      </CTAButton>
    </article>
  );
}
