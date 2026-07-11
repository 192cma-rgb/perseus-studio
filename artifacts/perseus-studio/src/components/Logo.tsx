import React from 'react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-semibold text-xl tracking-tight ${className}`}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
        <path d="M6 21V3H13C16.3137 3 19 5.68629 19 9C19 12.3137 16.3137 15 13 15H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="6" cy="3" r="1.5" fill="currentColor" />
        <circle cx="13" cy="3" r="1.5" fill="currentColor" />
        <circle cx="19" cy="9" r="1.5" fill="currentColor" />
        <circle cx="13" cy="15" r="1.5" fill="currentColor" />
        <circle cx="6" cy="15" r="1.5" fill="currentColor" />
        <circle cx="6" cy="21" r="1.5" fill="currentColor" />
      </svg>
      <span>Perseus Studio</span>
    </div>
  );
}