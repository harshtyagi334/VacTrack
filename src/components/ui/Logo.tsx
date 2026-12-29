import React from 'react';
import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
  theme?: 'dark' | 'light';
  showText?: boolean;
}

export function Logo({ className, theme = 'dark', showText = true }: LogoProps) {
  const isDark = theme === 'dark';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0D9488] shadow-sm ring-1 ring-[#0F766E]/10">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4.5 31 8.8v9.4c0 7.2-4.5 12.7-11 16.3-6.5-3.6-11-9.1-11-16.3V8.8L20 4.5Z" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 12v12M14 18h12" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      {showText && (
        <span className={cn('font-heading text-[25px] font-extrabold tracking-tight', isDark ? 'text-white' : 'text-[#183B56]')}>
          VacTrack
        </span>
      )}
    </div>
  );
}
