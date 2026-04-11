import SectionWrapper from '@/components/SectionWrapper';
import FeatureCard from '@/components/FeatureCard';
import CTABanner from '@/components/CTABanner';

export const metadata = { title: 'Membership | First Home' };

export default function MembershipPage() {
  const features = [
    ['Personalized home guidance', 'Practical recommendations tailored to your home profile and goals.'],
    ['What matters now', 'Know the highest priority action items this month.'],
    ['What can wait', 'Avoid urgency traps and delay low-impact spending with confidence.'],
    ['Upcoming costs', 'Track expected expenses so there are fewer financial surprises.'],
    ['Repair decision support', 'Pressure-test quotes and scope before committing money.'],
    ['First-year home planning', 'Follow a month-by-month roadmap designed for new homeowners.'],
  ];

  return (
    <>
      <SectionWrapper
        eyebrow="Membership"
        title="Calm, ongoing support for your first years of homeownership"
        description="A monthly membership built to help first-time homeowners make smarter decisions, stay ahead of costs, and feel in control."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, description]) => (
            <FeatureCard key={title} title={title} description={description} icon="•" />
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <CTABanner
          title="Membership that grows with your home"
          description="From seasonal upkeep to bigger repair calls, get support for each stage."
          primaryText="See Pricing"
          secondaryText="Talk to Us"
          primaryHref="/pricing"
          secondaryHref="/contact"
        />
      </SectionWrapper>
    </>
  );
}
