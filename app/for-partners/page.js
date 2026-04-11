import SectionWrapper from '@/components/SectionWrapper';
import FeatureCard from '@/components/FeatureCard';
import CTAButton from '@/components/CTAButton';

export const metadata = { title: 'For Partners | First Home' };

export default function PartnersPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="For Partners"
        title="Help your clients succeed after closing"
        description="We partner with professionals who want first-time homeowners to feel supported long after the transaction."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard title="Inspectors" description="Extend the value of your report with practical follow-through guidance for homeowners." icon="🔍" />
          <FeatureCard title="Real estate agents" description="Offer a thoughtful post-close support path that deepens client trust and referrals." icon="🏠" />
          <FeatureCard title="Lenders" description="Support borrowers with clearer cost planning and stronger homeowner confidence." icon="📊" />
        </div>
      </SectionWrapper>
      <SectionWrapper tone="bg-sand" title="How partnerships work" description="Co-branded onboarding, referral pathways, and launch materials to support your clients.">
        <CTAButton href="/contact">Discuss Partnership Options</CTAButton>
      </SectionWrapper>
    </>
  );
}
