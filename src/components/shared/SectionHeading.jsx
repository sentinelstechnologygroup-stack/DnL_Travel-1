// src/components/shared/SectionHeading.jsx
import React from 'react';

/**
 * @typedef {Object} SectionHeadingProps
 * @property {string} [eyebrow]
 * @property {string} title
 * @property {string} [subtitle]
 * @property {boolean} [centered]
 * @property {boolean} [light]
 */

/**
 * @param {SectionHeadingProps} props
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-2xl mx-auto' : ''}`}>
      {eyebrow ? (
        <p
          className={`text-sm font-semibold tracking-widest uppercase mb-3 ${
            light ? 'text-secondary' : 'text-secondary'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={`text-3xl md:text-4xl font-serif font-bold leading-tight ${
          light ? 'text-white' : 'text-foreground'
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? 'text-white/70' : 'text-muted-foreground'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}