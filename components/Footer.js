import Link from 'next/link';
import { footerLinks } from './data';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2 lg:px-8">
        <div>
          <p className="text-lg font-semibold">First Home</p>
          <p className="mt-3 max-w-sm text-muted">
            Ongoing monthly guidance for first-time homeowners who want fewer surprises and more confidence.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
          {footerLinks.map((item) => (
            <Link key={item.label} href={item.href} className="text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
