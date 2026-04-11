'use client';

import { useState } from 'react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <article key={item.question} className="rounded-2xl border border-line bg-surface">
            <button
              className="flex w-full items-center justify-between px-6 py-5 text-left"
              onClick={() => setOpenIndex(open ? -1 : index)}
              aria-expanded={open}
            >
              <span className="font-semibold">{item.question}</span>
              <span className="text-sage">{open ? '−' : '+'}</span>
            </button>
            {open && <div className="px-6 pb-6 text-muted">{item.answer}</div>}
          </article>
        );
      })}
    </div>
  );
}
