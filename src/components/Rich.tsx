import React from 'react';

/** Renders text where **words** become bold. */
const Rich: React.FC<{ text: string; strongClass?: string }> = ({ text, strongClass = 'font-bold' }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') ? (
        <strong key={i} className={strongClass}>
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    )}
  </>
);

export default Rich;
