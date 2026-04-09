import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PageHero({
  image,
  headline,
  subheadline,
  primaryCTA = { label: 'Plan My Trip', path: '/plan-my-trip' },
  secondaryCTA = { label: 'Contact Us', path: '/contact' },
  compact = false,
}) {
  return (
    <section className={`page-offset hero-shell ${compact ? 'hero-shell--compact' : 'hero-shell--standard'}`}>
      <div className="hero-media" aria-hidden="true">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />
      </div>

      <div className="hero-content">
        <div className="hero-container">
          <div className="max-w-3xl py-14 sm:py-16 lg:py-20">
            <h1
              className={`font-serif font-bold leading-[0.95] text-white ${
                compact
                  ? 'text-[clamp(2.5rem,5vw,4.75rem)]'
                  : 'text-[clamp(2.75rem,6vw,5.75rem)]'
              }`}
            >
              {headline}
            </h1>

            {subheadline ? (
              <p className="mt-5 max-w-2xl text-[clamp(1rem,1.5vw,1.125rem)] leading-7 text-white/85 sm:leading-8">
                {subheadline}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={primaryCTA.path}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-cyan-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-400"
              >
                {primaryCTA.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              {secondaryCTA ? (
                <Link
                  to={secondaryCTA.path}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  {secondaryCTA.label}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}