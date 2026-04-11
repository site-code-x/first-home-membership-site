import SectionWrapper from '@/components/SectionWrapper';
import FeatureCard from '@/components/FeatureCard';

export const metadata = { title: 'For Partners | First Home' };

export default function PartnersPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="For Partners"
        title="Help your clients succeed after closing"
        description="We partner with professionals who want first-time homeowners to feel supported long after the transaction."
      />
      <SectionWrapper title="Inspectors">
        <FeatureCard
          title="Extend the value of your report"
          description="We help homeowners understand inspection findings over time, so your work has lasting impact."
          icon="🔍"
        />
      </SectionWrapper>
      <SectionWrapper title="Real estate agents">
        <FeatureCard
          title="Stay a trusted advisor"
          description="Give clients a practical post-closing support path that reflects well on your brand and care."
          icon="🏠"
        />
      </SectionWrapper>
      <SectionWrapper title="Lenders">
        <FeatureCard
          title="Support long-term payment confidence"
          description="Better planning helps homeowners avoid costly surprises that create financial stress."
          icon="📊"
        />
      </SectionWrapper>
    </>
  );
}
