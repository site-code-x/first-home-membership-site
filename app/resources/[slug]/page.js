import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionWrapper from '@/components/SectionWrapper';
import { articles } from '../articles';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) return {};
  return { title: `${article.title} | Resources | First Home` };
}

export default function ResourceArticlePage({ params }) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) notFound();

  return (
    <SectionWrapper eyebrow="Resources" title={article.title} description={article.excerpt}>
      <article className="rounded-xl3 border border-line bg-surface p-8 shadow-soft">
        <p className="text-sm font-semibold text-accent">{article.readTime}</p>
        <div className="mt-6 space-y-5">
          <p>Most first-time homeowners are not looking for perfection. They want a calm, trustworthy way to make good decisions without feeling behind.</p>
          <p>This guide gives you a practical framework to decide what matters now, what can wait, and how to prepare your budget for likely repairs over the next 6 to 12 months.</p>
          <p>Start with three questions: is this issue causing active damage, does waiting increase total cost, and does this impact safety or essential systems? Your answers will quickly clarify the right timing.</p>
          <p>From there, create a simple rolling plan: one priority action for this month, one likely cost to plan for, and one item you intentionally defer. Repeat each month to build confidence and momentum.</p>
        </div>
        <Link href="/resources" className="mt-8 inline-block text-sm font-semibold text-accentDark">← Back to all resources</Link>
      </article>
    </SectionWrapper>
  );
}
