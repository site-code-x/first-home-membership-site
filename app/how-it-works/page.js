import CTABanner from '@/components/CTABanner';
import FeatureCard from '@/components/FeatureCard';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata = { title: 'How It Works | First Home' };

export default function HowItWorksPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="How it works"
        title="Simple, supportive guidance that meets you where you are"
        description="From your first month after closing through the seasons ahead, we keep you clear on priorities and prepared for costs."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard title="Step 1: Home intake" description="We learn your home, your concerns, and your budget comfort." icon="1" />
          <FeatureCard title="Step 2: Personalized plan" description="You receive a clear roadmap for what matters now, soon, and later." icon="2" />
          <FeatureCard title="Step 3: Ongoing support" description="As things change, your plan evolves with practical guidance." icon="3" />
        </div>
      </SectionWrapper>
      <SectionWrapper title="Support that feels human and practical">
        <p className="max-w-3xl text-lg text-muted">
          We translate homeownership into manageable decisions so you can protect your home without overwhelm.
        </p>
      </SectionWrapper>
      <SectionWrapper>
        <CTABanner
          title="Ready to see your first-year plan?"
          description="Start with a quick intake and receive clear next steps."
          primaryText="Start Your Plan"
          secondaryText="View Membership"
          primaryHref="/contact"
          secondaryHref="/membership"
        />
      </SectionWrapper>
    </>
  );
}
