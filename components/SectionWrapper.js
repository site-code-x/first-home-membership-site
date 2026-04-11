export default function SectionWrapper({ id, eyebrow, title, description, children, className = '', tone = 'bg-transparent' }) {
  return (
    <section id={id} className={`${tone} py-16 md:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {(eyebrow || title || description) && (
          <header className="mb-10 max-w-3xl md:mb-12">
            {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl">{title}</h2>}
            {description && <p className="mt-4 max-w-2xl text-lg">{description}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
