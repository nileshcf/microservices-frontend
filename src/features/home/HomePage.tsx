/**
 * HomePage — Premium athleisure storefront landing page
 *
 * Assembles: Navbar → Hero → Featured Products → Category Banners →
 * Trending Strip → Footer
 *
 * This is the Nike.com-inspired public landing page.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar         from '@/components/layout/Navbar';
import Footer         from '@/components/layout/Footer';
import HeroSection    from '@/components/home/HeroSection';
import ProductCard    from '@/components/home/ProductCard';
import CategoryBanner from '@/components/home/CategoryBanner';

import sneakersImg   from '@/assets/product-sneakers.png';
import joggersImg    from '@/assets/product-joggers.png';
import jacketImg     from '@/assets/product-jacket.png';
import sportsBraImg  from '@/assets/product-sportsbra.png';

// ── Product data ─────────────────────────────────────────────────────────────

const FEATURED_PRODUCTS = [
  {
    image:    sneakersImg,
    name:     'Elevate Air Prism',
    category: "Men's Running Shoes",
    price:    '$189',
    badge:    'Just In',
  },
  {
    image:    joggersImg,
    name:     'FlexWoven Jogger',
    category: "Men's Trousers",
    price:    '$115',
    badge:    'Best Seller',
  },
  {
    image:    jacketImg,
    name:     'StormBreaker Jacket',
    category: 'Unisex Outerwear',
    price:    '$225',
  },
  {
    image:    sportsBraImg,
    name:     'InfinityFit Bra',
    category: "Women's Sports Bra",
    price:    '$65',
    badge:    'New',
  },
];

const TRENDING_PRODUCTS = [
  { image: sneakersImg,  name: 'Air Prism SE',       category: "Men's Shoes",      price: '$199' },
  { image: joggersImg,   name: 'Tech Fleece Pant',    category: "Men's Trousers",   price: '$135' },
  { image: jacketImg,    name: 'Windrunner Jacket',   category: "Women's Jacket",   price: '$195' },
  { image: sportsBraImg, name: 'Dri-FIT Swoosh Bra', category: "Women's Bra",      price: '$55' },
];

// ── Arrow icon ───────────────────────────────────────────────────────────────

const ArrowRight: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

// ── Page ──────────────────────────────────────────────────────────────────────

const HomePage: React.FC = () => (
  <div className="min-h-screen bg-white">
    <Navbar />

    <main>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── Featured Products ───────────────────────────────────── */}
      <section className="section-container py-16 lg:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted mb-2">
              What's New
            </p>
            <h2 className="text-display text-brand-950">
              Featured
            </h2>
          </div>
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brand-950 hover:gap-3 transition-all duration-200"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>

        <Link
          to="/"
          className="sm:hidden mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-950"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* ── Inspiration banner ──────────────────────────────────── */}
      <section className="bg-surface-subtle py-16 lg:py-24">
        <div className="section-container text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted mb-4">
            Just Do It Better
          </p>
          <h2 className="text-hero text-brand-950 mb-6">
            DON'T STOP.<br />DON'T SETTLE.
          </h2>
          <p className="mx-auto max-w-xl text-base text-ink-muted leading-relaxed mb-8">
            Every thread. Every stitch. Every detail engineered for those who believe
            comfort and performance are not mutually exclusive.
          </p>
          <Link
            to="/"
            className="inline-flex h-14 items-center justify-center rounded-full bg-brand-950 px-10 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-brand-800 hover:scale-[1.02]"
          >
            Explore the Collection
          </Link>
        </div>
      </section>

      {/* ── Category Banners ────────────────────────────────────── */}
      <section className="py-4">
        <CategoryBanner />
      </section>

      {/* ── Trending Now ────────────────────────────────────────── */}
      <section className="section-container py-16 lg:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted mb-2">
              Popular Right Now
            </p>
            <h2 className="text-display text-brand-950">
              Trending
            </h2>
          </div>
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brand-950 hover:gap-3 transition-all duration-200"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {TRENDING_PRODUCTS.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      {/* ── Membership CTA ──────────────────────────────────────── */}
      <section className="bg-brand-950 py-20 lg:py-28">
        <div className="section-container text-center">
          <h2 className="text-display text-white mb-4">
            Become a Member
          </h2>
          <p className="mx-auto max-w-lg text-sm text-brand-400 leading-relaxed mb-8">
            Sign up for free. Join the community. Get member-exclusive rewards,
            free shipping, early access to new products, and more.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/auth/register"
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-sm font-semibold uppercase tracking-wide text-brand-950 transition-all duration-200 hover:bg-brand-100 hover:scale-[1.02]"
            >
              Join Us
            </Link>
            <Link
              to="/auth/login"
              className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white px-10 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-white hover:text-brand-950"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default HomePage;
