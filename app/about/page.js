import SectionWrapper from '@/components/SectionWrapper';

export const metadata = { title: 'About | First Home' };

export default function AboutPage() {
  return (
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
