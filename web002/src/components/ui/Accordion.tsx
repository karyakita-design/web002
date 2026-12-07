import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../../data/platformData';

interface AccordionProps {
  items: FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--laut-dalam-soft)] border-t border-b border-[var(--laut-dalam-soft)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              id={`trigger-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
            >
              <span className="text-base sm:text-lg font-medium text-[var(--laut-dalam)] group-hover:text-[var(--laguna-dark)] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[var(--laut-dalam-muted)] transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-[var(--laguna-dark)]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`panel-${item.id}`}
                role="region"
                aria-labelledby={`trigger-${item.id}`}
                className="pb-5 pr-8 text-[15px] leading-relaxed text-[var(--laut-dalam-muted)] prose-measure"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
