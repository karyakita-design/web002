import React from 'react';
import { AchievementBadgeDef } from '../../data/platformData';

interface AchievementBadgeProps {
  badge: AchievementBadgeDef;
  earned: boolean;
}

function BadgeGlyph({ symbol, earned }: { symbol: AchievementBadgeDef['symbol']; earned: boolean }) {
  const stroke = earned ? '#12355B' : '#58718C';
  const fill = earned ? '#FFB703' : '#E6F2F3';

  if (symbol === 'compass') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill={fill} stroke={stroke} strokeWidth="1.6" />
        <path d="M20 9L23.5 20L20 31L16.5 20L20 9Z" fill={earned ? '#FFFFFF' : 'none'} stroke={stroke} strokeWidth="1.4" />
        <circle cx="20" cy="20" r="2" fill={stroke} />
      </svg>
    );
  }
  if (symbol === 'island') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="10" fill={fill} stroke={stroke} strokeWidth="1.6" />
        <path d="M10 26C13 21 16.5 16 20 16C23.5 16 26.5 21.5 30 26H10Z" fill={earned ? '#1F8A8A' : 'none'} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M9 29H31" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (symbol === 'lighthouse') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill={fill} stroke={stroke} strokeWidth="1.6" />
        <path d="M17 29L18.5 16H21.5L23 29H17Z" fill={earned ? '#FFFFFF' : 'none'} stroke={stroke} strokeWidth="1.4" />
        <path d="M16 16H24M14 29H26M20 11V13" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill={fill} stroke={stroke} strokeWidth="1.6" />
      <path d="M20 12V28M15 16H25M13 23C13 26.5 16 28.5 20 28.5C24 28.5 27 26.5 27 23" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="11" r="2" stroke={stroke} strokeWidth="1.4" />
    </svg>
  );
}

export function AchievementBadge({ badge, earned }: AchievementBadgeProps) {
  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-xl border transition-colors ${
        earned
          ? 'bg-white border-[var(--laut-dalam-soft)]'
          : 'bg-[var(--air-dangkal)]/60 border-[var(--laut-dalam-soft)] opacity-80'
      }`}
    >
      <div className="shrink-0">
        <BadgeGlyph symbol={badge.symbol} earned={earned} />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h3 className="font-display text-base font-semibold text-[var(--laut-dalam)]">
            {badge.title}
          </h3>
          <span className="text-xs text-[var(--laut-dalam-muted)]">
            {earned ? 'Tercapai' : 'Belum terbuka'}
          </span>
        </div>
        <p className="mt-1 text-sm text-[var(--laut-dalam-muted)] leading-snug">
          {badge.description}
        </p>
      </div>
    </div>
  );
}
