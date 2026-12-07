import React from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export function EmptyState({
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-[24px_14px_28px_16px] bg-[var(--pasir)] border border-[var(--laut-dalam-soft)] p-8 sm:p-10 max-w-2xl">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="mb-5 text-[var(--laguna)]"
      >
        <circle cx="32" cy="32" r="26" stroke="#12355B" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="32" cy="32" r="18" stroke="#1F8A8A" strokeWidth="1.5" />
        <path d="M32 10V16M32 48V54M10 32H16M48 32H54" stroke="#12355B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M32 20L36.5 32L32 44L27.5 32L32 20Z" fill="#FFB703" stroke="#12355B" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="2.5" fill="#12355B" />
      </svg>
      <h2 className="font-display text-2xl sm:text-[28px] font-semibold text-[var(--laut-dalam)] mb-2">
        {title}
      </h2>
      <p className="text-[15px] text-[var(--laut-dalam-muted)] prose-measure mb-6">
        {description}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" onClick={onPrimaryAction}>
          {primaryActionLabel}
        </Button>
        {secondaryActionLabel && onSecondaryAction && (
          <Button variant="secondary" onClick={onSecondaryAction}>
            {secondaryActionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
