import React from 'react';
import { RegionData } from '../../data/curriculum';

interface IslandIconProps {
  shape: RegionData['islandShape'];
  className?: string;
  accent?: boolean;
}

export function IslandIcon({ shape, className = 'w-16 h-12', accent = false }: IslandIconProps) {
  const landFill = accent ? '#D5ECEC' : '#F7F3EA';
  const stroke = '#12355B';
  const contour = '#1F8A8A';

  if (shape === 'archipelago-west') {
    return (
      <svg viewBox="0 0 96 64" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 42C12 31 21 20 35 18C47 16 56 22 65 21C75 20 82 28 79 38C76 47 64 51 50 49C36 47 16 52 14 42Z"
          fill={landFill}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <path
          d="M27 37C29 30 37 26 47 28C56 30 61 36 55 41C48 45 25 43 27 37Z"
          stroke={contour}
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx="40" cy="34" r="3" fill="#FFB703" stroke={stroke} strokeWidth="1.2" />
        <circle cx="64" cy="33" r="2.2" fill={contour} />
      </svg>
    );
  }

  if (shape === 'archipelago-north') {
    return (
      <svg viewBox="0 0 96 64" fill="none" className={className} aria-hidden="true">
        <path
          d="M20 35C18 24 31 13 46 14C60 15 69 25 65 37C61 48 48 51 35 48C24 46 21 42 20 35Z"
          fill={landFill}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <path
          d="M71 29C71 23 78 21 83 25C87 29 85 37 78 38C72 38 71 34 71 29Z"
          fill={landFill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <path
          d="M32 33C34 26 43 22 51 26C56 29 55 37 46 39C38 40 31 38 32 33Z"
          stroke={contour}
          strokeWidth="1.2"
        />
        <circle cx="44" cy="32" r="3" fill="#FFB703" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }

  if (shape === 'archipelago-east') {
    return (
      <svg viewBox="0 0 96 64" fill="none" className={className} aria-hidden="true">
        <path
          d="M15 39C14 29 25 22 36 25C43 27 48 21 58 19C70 17 82 24 81 36C80 46 68 50 55 47C45 45 40 49 29 48C20 47 16 44 15 39Z"
          fill={landFill}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <path
          d="M52 34C54 28 63 26 69 31C72 34 70 40 62 40C55 40 50 38 52 34Z"
          stroke={contour}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <circle cx="62" cy="34" r="3" fill="#FFB703" stroke={stroke} strokeWidth="1.2" />
        <circle cx="29" cy="37" r="2.2" fill={contour} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 34C18 23 30 18 42 22C49 24 53 33 47 41C40 49 24 49 18 42C16 40 15 37 16 34Z"
        fill={landFill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <path
        d="M55 39C56 30 67 24 77 28C84 31 85 41 78 46C70 50 54 47 55 39Z"
        fill={landFill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <path d="M46 34L57 37" stroke={contour} strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="33" cy="34" r="2.8" fill="#FFB703" stroke={stroke} strokeWidth="1.2" />
      <circle cx="70" cy="38" r="2.4" fill={contour} />
    </svg>
  );
}
