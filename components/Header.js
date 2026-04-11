'use client';

import Link from 'next/link';
import { useState } from 'react';
import CTAButton from './CTAButton';
import { navItems } from './data';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="text-lg font-semibold">
          First Home
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/sign-in" className="text-sm font-semibold text-muted hover:text-ink">
            Sign In
          </Link>
          <CTAButton href="/contact">Start Your Plan</CTAButton>
        </div>

        <button className="md:hidden" onClick={() => setOpen((s) => !s)} aria-label="Open menu">
          <span className="text-2xl">☰</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-surface px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="text-muted">
                {item.label}
              </Link>
            ))}
            <Link href="/sign-in" className="text-muted" onClick={() => setOpen(false)}>
              Sign In
            </Link>
            <CTAButton href="/contact" className="w-full" onClick={() => setOpen(false)}>
              Start Your Plan
            </CTAButton>
          </nav>
        </div>
      )}
    </header>
  );
}
