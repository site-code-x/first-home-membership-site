import SectionWrapper from '@/components/SectionWrapper';
import CTAButton from '@/components/CTAButton';

export const metadata = { title: 'Support | First Home' };

export default function SupportPage() {
  return (
    <SectionWrapper
      eyebrow="Support"
      title="Need help with your membership?"
      description="Reach out and our team will follow up with guidance for your next steps."
    >
      <CTAButton href="/contact">Contact Support</CTAButton>
    </SectionWrapper>
  );
}
