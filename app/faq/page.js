import FAQAccordion from '@/components/FAQAccordion';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata = { title: 'FAQ | First Home' };

const items = [
  {
    question: 'I just bought my first home. When should I join?',
    answer: 'Most members join within the first six months after closing, but anytime in your first few years is helpful.',
  },
  {
    question: 'Can you help me decide if a repair quote is reasonable?',
    answer: 'Yes. We help you review scope, timing, and tradeoffs so you can decide with more confidence.',
  },
  {
    question: 'Do you only help with emergencies?',
    answer: 'No. Our focus is proactive planning so emergencies are less likely to derail your budget.',
  },
  {
    question: 'Is this a replacement for home insurance?',
    answer: 'No. Insurance and warranty products are different. We provide guidance, planning, and decision support.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes. Monthly plans are flexible, and annual plans renew only with clear notice.',
  },
  {
    question: 'Does this include contractor booking?',
    answer: 'No. We are not a marketplace. We help you prepare before choosing and hiring any service provider.',
  },
];

export default function FAQPage() {
  return (
    <SectionWrapper eyebrow="FAQ" title="Common questions from first-time homeowners">
      <FAQAccordion items={items} />
    </SectionWrapper>
  );
}
