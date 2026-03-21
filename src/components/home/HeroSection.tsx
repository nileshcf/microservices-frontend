/**
 * HeroSection — Massive full-width hero with oversized typography
 *
 * Full-viewport hero with a lifestyle background image,
 * huge Space Grotesk headline, subtitle, and a bold CTA.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-lifestyle.png';

const HeroSection: React.FC = () => (
  <section className="relative w-full overflow-hidden bg-brand-100">
    {/* Background image */}
    <div className="relative h-[90vh] min-h-[600px] max-h-[900px]">
      <img
        src={heroImage}
        alt="Athlete in motion — move without limits"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div className="section-container pb-16 lg:pb-20">
          <div className="max-w-3xl animate-fade-up">
            {/* Eyebrow */}
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-4">
              Spring 2026 Collection
            </p>

            {/* Massive headline */}
            <h1 className="text-hero text-white text-balance">
              MOVE<br />
              WITHOUT<br />
              LIMITS
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-lg text-base lg:text-lg text-white/80 leading-relaxed">
              Engineered for those who refuse to stand still. Performance fabrics
              meet timeless design in our most advanced collection yet.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4" style={{ animationDelay: '0.15s' }}>
              <Link
                to="/"
                className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-sm font-semibold uppercase tracking-wide text-brand-950 transition-all duration-200 hover:bg-brand-100 hover:scale-[1.02]"
              >
                Shop Collection
              </Link>
              <Link
                to="/"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white px-10 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-white hover:text-brand-950"
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
