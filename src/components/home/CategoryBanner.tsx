/**
 * CategoryBanner — Full-bleed lifestyle category banners
 *
 * Side-by-side or stacked grid of category cards with
 * background lifestyle images, bold text overlay, and a "Shop" CTA.
 */

import React from 'react';
import { Link } from 'react-router-dom';

import runningImg  from '@/assets/category-running.png';
import trainingImg from '@/assets/category-training.png';

interface CategoryItem {
  title:    string;
  subtitle: string;
  image:    string;
  cta:      string;
  href:     string;
}

const CATEGORIES: CategoryItem[] = [
  {
    title:    'Running',
    subtitle: 'Breathe easy, run far',
    image:    runningImg,
    cta:      'Shop Running',
    href:     '/',
  },
  {
    title:    'Training',
    subtitle: 'Built to push limits',
    image:    trainingImg,
    cta:      'Shop Training',
    href:     '/',
  },
];

const CategoryBanner: React.FC = () => (
  <section className="section-container py-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {CATEGORIES.map((cat) => (
        <Link
          key={cat.title}
          to={cat.href}
          className="group relative block overflow-hidden rounded-lg aspect-[4/5] md:aspect-[3/4] lg:aspect-[16/10]"
        >
          {/* Background image */}
          <img
            src={cat.image}
            alt={cat.title}
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/70 mb-2">
              {cat.subtitle}
            </p>
            <h3 className="text-display text-white mb-4">
              {cat.title}
            </h3>
            <span className="inline-flex h-11 items-center justify-center rounded-full bg-white px-8 text-xs font-semibold uppercase tracking-wider text-brand-950 transition-all duration-200 group-hover:bg-brand-100 group-hover:scale-[1.02]">
              {cat.cta}
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default CategoryBanner;
