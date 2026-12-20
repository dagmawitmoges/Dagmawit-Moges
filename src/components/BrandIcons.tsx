import React from 'react';

type IconProps = { size?: number; className?: string };

// The house mark from the Michu app header (michu-api/public/index.html).
export const MichuHouse: React.FC<IconProps> = ({ size = 32, className }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
    <path d="M3 15 16 4l13 11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M7 14v13h18V14" fill="none" stroke="currentColor" strokeWidth="2.6" />
    <path d="M13 27v-7h6v7" fill="currentColor" />
  </svg>
);
