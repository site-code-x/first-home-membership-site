import SectionWrapper from '@/components/SectionWrapper';
import FeatureCard from '@/components/FeatureCard';

export const metadata = { title: 'Resources | First Home' };

export default function ResourcesPage() {
  return (
    <SectionWrapper
      eyebrow="Resources"
      title="Helpful guides for first-time homeowners"
      description="A growing library of practical education for maintenance, budgeting, and repair decisions."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <FeatureCard title="Seasonal home checklist" description="Know what to inspect each season and what can safely wait." icon="📅" />
        <FeatureCard title="Repair cost planning guide" description="Build a realistic cushion for common first-year expenses." icon="💵" />
        <FeatureCard title="Vendor decision worksheet" description="Compare quotes and priorities without feeling rushed." icon="🧾" />
      </div>
    </SectionWrapper>
  );
}
