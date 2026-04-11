import Image from 'next/image';
import SectionWrapper from '@/components/SectionWrapper';
import CTAButton from '@/components/CTAButton';

export const metadata = { title: 'Contact | First Home' };

export default function ContactPage() {
  return (
    <>
      <SectionWrapper
        eyebrow="Contact"
        title="We’d love to hear from you"
        description="Ask about membership, partner opportunities, or support."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <form className="rounded-xl3 border border-line bg-surface p-6 shadow-soft">
            <div className="grid gap-4">
              <label className="text-sm font-medium text-ink">Name<input className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2" type="text" placeholder="Your name" /></label>
              <label className="text-sm font-medium text-ink">Email<input className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2" type="email" placeholder="you@example.com" /></label>
              <label className="text-sm font-medium text-ink">I am contacting about<select className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2"><option>Membership</option><option>Partner inquiry</option><option>General support</option></select></label>
              <label className="text-sm font-medium text-ink">Message<textarea className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2" rows="5" placeholder="How can we help?" /></label>
            </div>
            <CTAButton type="submit" className="mt-5">Send Message</CTAButton>
          </form>

          <div className="space-y-5 rounded-xl3 border border-line bg-surface p-6 shadow-soft">
            <Image src="/images/paperwork-kitchen-table.svg" alt="Homeowner planning at kitchen table" width={1200} height={800} className="w-full rounded-2xl border border-line" />
            <h3 className="text-2xl font-semibold">Other ways to connect</h3>
            <p>Partner inquiries: partnerships@firsthome.example</p>
            <p>Support: support@firsthome.example</p>
            <p>General: hello@firsthome.example</p>
          </div>
        </div>
      </SectionWrapper>
    </>
    <SectionWrapper
      eyebrow="Contact"
      title="We’d love to hear from you"
      description="Ask about membership, partner opportunities, or support."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <form className="rounded-xl2 border border-line bg-surface p-6 shadow-card">
          <div className="grid gap-4">
            <label className="text-sm font-medium">
              Name
              <input className="mt-1 w-full rounded-xl border border-line px-3 py-2" type="text" placeholder="Your name" />
            </label>
            <label className="text-sm font-medium">
              Email
              <input className="mt-1 w-full rounded-xl border border-line px-3 py-2" type="email" placeholder="you@example.com" />
            </label>
            <label className="text-sm font-medium">
              I am contacting about
              <select className="mt-1 w-full rounded-xl border border-line px-3 py-2">
                <option>Membership</option>
                <option>Partner inquiry</option>
                <option>General support</option>
              </select>
            </label>
            <label className="text-sm font-medium">
              Message
              <textarea className="mt-1 w-full rounded-xl border border-line px-3 py-2" rows="5" placeholder="How can we help?" />
            </label>
          </div>
          <CTAButton type="submit" className="mt-5">
            Send Message
          </CTAButton>
        </form>

        <div className="space-y-5 rounded-xl2 border border-line bg-surface p-6 shadow-card">
          <h3 className="text-2xl font-semibold">Other ways to connect</h3>
          <p className="text-muted">Partner inquiries: partnerships@firsthome.example</p>
          <p className="text-muted">Support: support@firsthome.example</p>
          <p className="text-muted">General: hello@firsthome.example</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
