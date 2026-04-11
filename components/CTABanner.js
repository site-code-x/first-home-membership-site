import CTAButton from './CTAButton';

export default function CTABanner({ title, description, primaryText, secondaryText, primaryHref, secondaryHref }) {
  return (
    <div className="rounded-xl3 border border-line bg-surface px-8 py-10 shadow-card md:flex md:items-center md:justify-between md:gap-8">
      <div className="max-w-2xl">
        <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
        <p className="mt-3">{description}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
        <CTAButton href={primaryHref}>{primaryText}</CTAButton>
        <CTAButton href={secondaryHref} variant="secondary">{secondaryText}</CTAButton>
    <div className="rounded-xl2 border border-line bg-surface px-8 py-10 shadow-card md:flex md:items-center md:justify-between">
      <div className="max-w-2xl">
        <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
        <p className="mt-3 text-muted">{description}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
        <CTAButton href={primaryHref}>{primaryText}</CTAButton>
        <CTAButton href={secondaryHref} variant="secondary">
          {secondaryText}
        </CTAButton>
      </div>
    </div>
  );
}
