import React from 'react';
import type { Logo } from '../data/content';

// A project's logo: either its real logo image, or an icon + name mark in its own colours.
const ProjectLogo: React.FC<{ logo: Logo; size?: 'md' | 'lg' }> = ({ logo, size = 'md' }) => {
  const lg = size === 'lg';
  if (logo.kind === 'image') {
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        className={`h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 ${
          lg ? 'max-h-[55%] max-w-[75%]' : 'max-h-36 max-w-[80%]'
        }`}
      />
    );
  }
  const Icon = logo.icon;
  const long = logo.name.length > 14;
  // Smaller on phones so the mark always fits inside a half-width tile.
  const tile = lg ? 'h-14 w-14 rounded-2xl md:h-16 md:w-16' : 'h-10 w-10 rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl';
  const iconSize = logo.iconBg ? 'h-5 w-5 sm:h-7 sm:w-7' : 'h-8 w-8 sm:h-11 sm:w-11';
  const text = long
    ? lg
      ? 'text-lg md:text-2xl'
      : 'text-base sm:text-xl'
    : lg
      ? 'text-2xl md:text-4xl'
      : 'text-2xl sm:text-3xl';
  return (
    <div className="flex max-w-[85%] items-center gap-2 transition-transform duration-500 group-hover:scale-105 sm:gap-3" aria-hidden>
      {Icon && (
        <span
          className={`grid shrink-0 place-items-center ${logo.iconBg ? tile : ''}`}
          style={{ background: logo.iconBg, color: logo.iconColor }}
        >
          <Icon className={iconSize} />
        </span>
      )}
      <span className={`font-black leading-tight tracking-tight ${text}`} style={{ color: logo.color }}>
        {logo.name}
      </span>
    </div>
  );
};

export default ProjectLogo;
