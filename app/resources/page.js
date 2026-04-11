import Image from 'next/image';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import { articles } from './articles';
import SectionWrapper from '@/components/SectionWrapper';
import FeatureCard from '@/components/FeatureCard';

export const metadata = { title: 'Resources | First Home' };

export default function ResourcesPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="Resources"
        title="Trusted guidance for first-time homeowners"
        description="Editorial-style guides to help you prioritize repairs, understand costs, and plan your first year with more confidence."
      >
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="rounded-xl3 border border-line bg-surface p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Featured guide</p>
            <h3 className="mt-3 text-2xl font-semibold">What to fix now vs what can wait</h3>
            <p className="mt-3">Use a simple urgency-impact matrix to decide where your time and money go first.</p>
            <Link href="/resources/what-to-fix-now-vs-what-can-wait" className="mt-6 inline-block font-semibold text-accentDark">Read article →</Link>
          </div>
          <Image src="/images/repair-decision.svg" alt="Homeowner evaluating home repair priorities" width={1200} height={800} className="w-full rounded-xl3 border border-line shadow-soft" />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="bg-sand" title="Latest homeowner guides">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="rounded-xl3 border border-line bg-surface p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{article.readTime}</p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{article.title}</h3>
              <p className="mt-3">{article.excerpt}</p>
              <Link href={`/resources/${article.slug}`} className="mt-5 inline-block text-sm font-semibold text-accentDark">Read now →</Link>
            </article>
          ))}
        </div>
      </SectionWrapper>
    </>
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
