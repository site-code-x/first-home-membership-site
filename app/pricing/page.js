import PricingCard from '@/components/PricingCard';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata = { title: 'Pricing | First Home' };

export default function PricingPage() {
  return (
    <SectionWrapper
      eyebrow="Pricing"
      title="Straightforward plans for every stage"
      description="Tasteful placeholder pricing you can refine as your launch plans evolve."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <PricingCard
          name="Monthly Membership"
          price="$29/mo"
          detail="Flexible monthly billing"
          features={[
            'Personalized monthly priorities',
            'What can wait guidance',
            'Upcoming cost planning',
            'Repair decision support',
          ]}
        />
        <PricingCard
          name="Annual Membership"
          price="$290/yr"
          detail="Best value, billed annually"
          highlighted
          features={[
            'Everything in Monthly',
            'Annual home confidence review',
            'Seasonal planning refreshes',
            'Priority member support',
          ]}
        />
        <PricingCard
          name="Premium Setup / Inspection Roadmap add-on"
          price="$199 one-time"
          detail="For new move-ins or recent closings"
          features={[
            'Inspection report translation',
            '90-day action roadmap',
            'Budget-ready repair sequencing',
            'First-year planning kickoff',
          ]}
        />
      </div>
    </SectionWrapper>
  );
}
