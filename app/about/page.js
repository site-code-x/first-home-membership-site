import Image from 'next/image';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata = { title: 'About | First Home' };

export default function AboutPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="About"
        title="Most people get lots of help buying a home and almost no help living in it."
        description="That gap inspired First Home. We built a calm, practical membership that supports first-time homeowners after the excitement of closing wears off and real decisions begin."
      >
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <p>Our mission is simple: reduce overwhelm, prevent avoidable mistakes, and help people feel more confident in the homes they worked so hard to buy.</p>
            <p>We believe trustworthy guidance should feel clear, warm, and grounded in everyday reality — not fear, hype, or pressure.</p>
          </div>
          <Image src="/images/warm-home-interior.svg" alt="Warm interior scene in a first home" width={1200} height={800} className="w-full rounded-xl3 border border-line shadow-soft" />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="bg-sand" title="What we believe">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['Clarity over complexity', 'Homeownership advice should be easy to understand and act on.'],
            ['Confidence over panic', 'Good planning reduces stress and expensive reactionary decisions.'],
            ['Support over transactions', 'We are here month after month, not just for one moment.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl3 border border-line bg-surface p-6 shadow-soft"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3">{text}</p></div>
          ))}
        </div>
      </SectionWrapper>
    </>
    <SectionWrapper
      eyebrow="About"
      title="Most people get lots of help buying a home and almost no help living in it."
      description="That gap inspired First Home. We built a calm, practical membership that supports first-time homeowners after the excitement of closing wears off and real decisions begin."
    >
      <div className="max-w-3xl space-y-4 text-muted">
        <p>
          Our mission is simple: reduce overwhelm, prevent avoidable mistakes, and help people feel more confident in the homes they worked so hard to buy.
        </p>
        <p>
          We believe trustworthy guidance should feel clear, warm, and grounded in everyday reality — not fear, hype, or pressure.
        </p>
      </div>
    </SectionWrapper>
  );
}
