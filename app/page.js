import Image from 'next/image';
import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import CTABanner from '@/components/CTABanner';
import FAQAccordion from '@/components/FAQAccordion';
import FeatureCard from '@/components/FeatureCard';
import SectionWrapper from '@/components/SectionWrapper';
import TestimonialCard from '@/components/TestimonialCard';

const pillars = [
  {
    title: 'Understand what matters now',
    description: 'Get a clearer sense of which issues deserve attention now and which ones can wait.',
    description: 'Get clear, timely guidance so you can focus on the highest-impact decisions first.',
    icon: '✓',
  },
  {
    title: 'Know what can wait',
    description: 'Avoid panic spending and make decisions with more confidence.',
    description: 'Separate urgent fixes from upgrades and avoid spending when it is not yet necessary.',
    icon: '⏳',
  },
  {
    title: 'Prepare for upcoming costs',
    description: 'See what may need attention in the months ahead so you are not caught off guard.',
    description: 'See what is likely coming in the next 3, 6, and 12 months so you are not caught off guard.',
    icon: '$',
  },
];

const faqItems = [
  { question: 'Is this only for brand-new homeowners?', answer: 'It is designed for first-time homeowners, especially during the first one to three years when decisions feel the most overwhelming.' },
  { question: 'Do you send contractors to my house?', answer: 'No. We are not a contractor marketplace. We help you decide what to do, when to do it, and how to budget before you hire anyone.' },
  { question: 'Will this replace my inspector or agent?', answer: 'No, we complement those professionals by giving you ongoing guidance long after closing day.' },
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
      <SectionWrapper className="pt-24 md:pt-32" tone="bg-bg">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">Monthly support for first-time homeowners</p>
            <h1 className="text-hero font-semibold">First-time homeownership is overwhelming. We help you know what matters, what can wait, and what to do next.</h1>
            <p className="mt-7 max-w-xl text-lg">
              When homeownership gets confusing and expensive, we have your back with clear guidance that helps you avoid costly mistakes and stay ahead of what&apos;s coming.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTAButton href="/contact">Start Your Plan</CTAButton>
              <CTAButton href="/how-it-works" variant="secondary">See How It Works</CTAButton>
            </div>
          </div>
          <div className="space-y-4 rounded-xl3 border border-line bg-surface p-4 shadow-card">
            <Image src="/assets/home-plan-preview.svg" alt="Homeowner plan dashboard preview" width={960} height={640} className="w-full rounded-2xl border border-line" priority />
            <div className="grid gap-3 rounded-2xl bg-sand p-4 text-sm">
              <div className="flex justify-between"><span>What matters now</span><span className="font-semibold text-accentDark">Gutter drainage</span></div>
              <div className="flex justify-between"><span>What can wait</span><span className="font-semibold text-accentDark">Bedroom repaint</span></div>
              <div className="flex justify-between"><span>Upcoming costs</span><span className="font-semibold text-accentDark">$350–$700</span></div>
              <div className="flex justify-between"><span>Next steps</span><span className="font-semibold text-accentDark">Book seasonal HVAC check</span></div>
            </div>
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

      <SectionWrapper title="No one really prepares you for what happens after closing" description="The to-do list is long, the advice is scattered, and every decision can feel expensive.">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard title="Unexpected repairs" description="Small issues can turn into expensive problems fast when you are not sure what matters most." icon="!" />
          <FeatureCard title="Conflicting advice" description="Inspectors, contractors, friends, and the internet all say different things. It is hard to know who to trust." icon="?" />
          <FeatureCard title="Budget uncertainty" description="You know homeownership will cost money. You just do not know what is coming or how to prepare for it." icon="$" />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="bg-sand" title="A small monthly membership that helps you avoid big, expensive mistakes" description="Built for first-time homeowners who want practical guidance, not information overload.">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => <FeatureCard key={pillar.title} {...pillar} />)}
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
          {[['Share your home details', 'Tell us about your home, concerns, and budget comfort.'], ['Get your plan', 'Receive a personalized month-by-month roadmap for your first year.'], ['Stay supported', 'Use ongoing check-ins and guidance whenever new questions come up.']].map(([title, desc], i) => (
          {[
            ['Share your home details', 'Tell us about your home, concerns, and budget comfort.'],
            ['Get your plan', 'Receive a personalized month-by-month roadmap for your first year.'],
            ['Stay supported', 'Use ongoing check-ins and guidance whenever new questions come up.'],
          ].map(([title, desc], i) => (
            <FeatureCard key={title} title={`${i + 1}. ${title}`} description={desc} icon={i + 1} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="bg-stone" title="What’s inside the membership">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            'A personalized first-year home plan',
            'Clear priorities for what to handle now and what can wait',
            'A simple view of costs that may be coming up',
            'Better decision support before you spend money',
            'Seasonal reminders with context, not just checklists',
            'More confidence around major home systems and repairs',
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-line bg-surface p-5 shadow-soft"><p className="font-medium text-ink">{item}</p></div>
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
        <p className="max-w-3xl text-lg text-ink">We are a membership for first-time homeowners who want clear guidance before small issues become expensive mistakes. We help you stay grounded, prioritize wisely, and feel more confident about what to do next.</p>
      </SectionWrapper>

      <SectionWrapper tone="bg-sand" title="Real life at home is emotional and practical">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Image src="/images/homeowners-living-room.svg" alt="Homeowners relaxing in their new home" width={1200} height={800} className="w-full rounded-xl3 border border-line shadow-soft" />
          <div>
            <h3 className="text-3xl font-semibold">Clarity lowers stress.</h3>
            <p className="mt-4 max-w-xl">When you understand what matters now and what can wait, homeownership starts feeling manageable again.</p>
            <CTAButton href="/membership" variant="secondary" className="mt-6">Explore Membership</CTAButton>
          </div>
        </div>
        <p className="max-w-3xl text-lg text-muted">
          We are your ongoing homeowner guidance membership. We help you make better decisions before urgent repairs, expensive projects, or sales pressure push you into the wrong move.
        </p>
      </SectionWrapper>

      <SectionWrapper title="Example outcomes / dashboard preview">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl3 border border-line bg-surface p-7 shadow-soft">
            <h3 className="text-xl font-semibold">This quarter forecast</h3>
            <p className="mt-3">Expected cost range: $850–$1,400</p>
            <p>Top priority: address exterior drainage before heavy rain.</p>
            <p>Safe to defer: cosmetic bathroom updates for 9+ months.</p>
          </div>
          <TestimonialCard quote="I stopped second-guessing every home decision. I finally knew what to tackle first and what not to panic about." name="Maya R." meta="First-time homeowner, Phoenix" />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="bg-stone" title="The first year of homeownership can feel like a constant stream of expensive decisions." description="You do not need to know everything. You just need a trusted way to understand what matters, what can wait, and how to stay ahead of bigger problems.">
        <CTAButton href="/contact">Start Your Plan</CTAButton>
      </SectionWrapper>

      <SectionWrapper title="Pricing teaser" description="Choose the level of support that fits your needs today.">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Monthly membership', 'Flexible month-to-month guidance and planning support.'],
            ['Annual option', 'Lower effective monthly cost with year-round confidence.'],
            ['Premium setup add-on', 'A one-time inspection roadmap and first 90-day plan.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-line bg-surface p-5 shadow-soft"><p className="font-semibold text-ink">{title}</p><p className="mt-2 text-sm">{text}</p></div>
          ))}
        </div>
        <CTAButton href="/pricing" variant="secondary" className="mt-6">View detailed pricing</CTAButton>
      </SectionWrapper>

      <SectionWrapper tone="bg-sand" title="FAQ preview">
        <FAQAccordion items={faqItems} />
        <Link href="/faq" className="mt-5 inline-block text-sm font-semibold text-accentDark">See all questions →</Link>
      </SectionWrapper>

      <SectionWrapper title="Feel more confident in your home and more prepared for what comes next">
        <CTABanner title="Your home is one of the biggest investments of your life." description="Get practical, trustworthy guidance each month so you can protect it with confidence." primaryText="Start Your Plan" secondaryText="See How It Works" primaryHref="/contact" secondaryHref="/how-it-works" />
      </SectionWrapper>

      <SectionWrapper tone="bg-stone" className="pt-0">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl font-semibold">Support that feels human, not transactional.</h3>
            <p className="mt-4 max-w-xl">We combine practical planning tools with warm, ongoing guidance so homeowners can make decisions confidently.</p>
            <CTAButton href="/resources" variant="secondary" className="mt-6">Read homeowner resources</CTAButton>
          </div>
          <Image src="/images/paperwork-kitchen-table.svg" alt="Homeowner reviewing paperwork at kitchen table" width={1200} height={800} className="w-full rounded-xl3 border border-line shadow-soft" />
        </div>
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
