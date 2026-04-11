import Image from 'next/image';
import CTAButton from '@/components/CTAButton';
import CTABanner from '@/components/CTABanner';
import FAQAccordion from '@/components/FAQAccordion';
import FeatureCard from '@/components/FeatureCard';
import SectionWrapper from '@/components/SectionWrapper';
import TestimonialCard from '@/components/TestimonialCard';

const pillars = [
  {
    title: 'Understand what matters now',
    description: 'Get clear, timely guidance so you can focus on the highest-impact decisions first.',
    icon: '✓',
  },
  {
    title: 'Know what can wait',
    description: 'Separate urgent fixes from upgrades and avoid spending when it is not yet necessary.',
    icon: '⏳',
  },
  {
    title: 'Prepare for upcoming costs',
    description: 'See what is likely coming in the next 3, 6, and 12 months so you are not caught off guard.',
    icon: '$',
  },
];

const faqItems = [
  {
    question: 'Is this only for brand-new homeowners?',
    answer:
      'It is designed for first-time homeowners, especially during the first one to three years when decisions feel the most overwhelming.',
  },
  {
    question: 'Do you send contractors to my house?',
    answer:
      'No. We are not a contractor marketplace. We help you decide what to do, when to do it, and how to budget before you hire anyone.',
  },
  {
    question: 'Will this replace my inspector or agent?',
    answer:
      'No, we complement those professionals by giving you ongoing guidance long after closing day.',
  },
];

export default function HomePage() {
  return (
    <>
      <SectionWrapper className="pt-20 md:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-sage">Monthly support for first-time homeowners</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              First-time homeownership is overwhelming. We help you know what matters, what can wait, and what to do next.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              When homeownership gets confusing and expensive, we have your back with clear guidance that helps you avoid costly mistakes and stay ahead of what&apos;s coming.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/contact">Start Your Plan</CTAButton>
              <CTAButton href="/how-it-works" variant="secondary">
                See How It Works
              </CTAButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl2 border border-line bg-surface p-3 shadow-card">
            <Image
              src="/assets/home-plan-preview.svg"
              alt="Preview of a first-year homeowner planning dashboard"
              width={960}
              height={640}
              className="h-auto w-full rounded-2xl"
              priority
            />
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title="No one really prepares you for what happens after closing"
        description="The paperwork ends, the to-do list starts, and every decision suddenly feels expensive. We help you move from stressed and reactive to calm and organized."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {['Unexpected repairs', 'Conflicting advice', 'Budget uncertainty'].map((item) => (
            <div key={item} className="rounded-xl2 border border-line bg-surface p-6 shadow-card">
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="mt-2 text-muted">You do not need to guess what to do first or spend money before you are ready.</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        title="A small monthly membership that helps you avoid big, expensive mistakes"
        description="Built for first-time homeowners who want practical guidance, not information overload."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper title="How it works">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Share your home details', 'Tell us about your home, concerns, and budget comfort.'],
            ['Get your plan', 'Receive a personalized month-by-month roadmap for your first year.'],
            ['Stay supported', 'Use ongoing check-ins and guidance whenever new questions come up.'],
          ].map(([title, desc], i) => (
            <FeatureCard key={title} title={`${i + 1}. ${title}`} description={desc} icon={i + 1} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper title="What’s inside the membership">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            'Personalized first-year home plan',
            'Priority list: what matters now vs what can wait',
            'Upcoming cost calendar and budgeting guidance',
            'Repair decision support before you spend',
            'Seasonal maintenance reminders with context',
            'Confidence-building education for major systems',
          ].map((item) => (
            <div key={item} className="rounded-xl2 border border-line bg-surface p-5 shadow-card">
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper title="Not a contractor marketplace. Not a generic AI chatbot.">
        <p className="max-w-3xl text-lg text-muted">
          We are your ongoing homeowner guidance membership. We help you make better decisions before urgent repairs, expensive projects, or sales pressure push you into the wrong move.
        </p>
      </SectionWrapper>

      <SectionWrapper title="Example outcomes / dashboard preview">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl2 border border-line bg-surface p-7 shadow-card">
            <h3 className="text-xl font-semibold">This quarter forecast</h3>
            <p className="mt-3 text-muted">Expected cost range: $850–$1,400</p>
            <p className="text-muted">Top priority: address exterior drainage before heavy rain.</p>
            <p className="text-muted">Safe to defer: cosmetic bathroom updates for 9+ months.</p>
          </div>
          <TestimonialCard
            quote="I stopped second-guessing every home decision. I finally knew what to tackle first and what not to panic about."
            name="Maya R."
            meta="First-time homeowner, Phoenix"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper title="Pricing teaser" description="Simple membership pricing with no long-term lock-in required.">
        <CTAButton href="/pricing" variant="secondary">
          View pricing options
        </CTAButton>
      </SectionWrapper>

      <SectionWrapper title="FAQ preview">
        <FAQAccordion items={faqItems} />
      </SectionWrapper>

      <SectionWrapper title="Feel more confident in your home and more prepared for what comes next">
        <CTABanner
          title="Your home is one of the biggest investments of your life."
          description="Get practical, trustworthy guidance each month so you can protect it with confidence."
          primaryText="Start Your Plan"
          secondaryText="See How It Works"
          primaryHref="/contact"
          secondaryHref="/how-it-works"
        />
      </SectionWrapper>
    </>
  );
}
