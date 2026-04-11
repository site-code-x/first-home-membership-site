'use client';

import { useState } from 'react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-xl3 border border-line bg-surface shadow-soft">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <article key={item.question} className="bg-surface">
            <button
              className="flex w-full items-center justify-between gap-3 px-6 py-5 text-left md:px-8"
              onClick={() => setOpenIndex(open ? -1 : index)}
              aria-expanded={open}
            >
              <span className="font-semibold text-ink">{item.question}</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-accentDark">
                {open ? '–' : '+'}
              </span>
            </button>
            {open && <div className="px-6 pb-6 md:px-8"><p>{item.answer}</p></div>}
          </article>
        );
      })}
    </div>
  );
}
