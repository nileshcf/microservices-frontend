/**
 * ProductCard — Clean, minimal product card with hover effects
 *
 * Square image, product name, category, price.
 * Optional "Just In" badge and heart/favorite toggle.
 */

import React, { useState } from 'react';

interface ProductCardProps {
  image:    string;
  name:     string;
  category: string;
  price:    string;
  badge?:   string;
}

const HeartFilled: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
  </svg>
);

const HeartOutline: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  name,
  category,
  price,
  badge,
}) => {
  const [liked, setLiked] = useState(false);

  return (
    <article className="product-card group cursor-pointer">
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-subtle mb-4">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge */}
        {badge && (
          <span className="absolute top-3 left-3 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-950 rounded-full shadow-sm">
            {badge}
          </span>
        )}

        {/* Favorite button */}
        <button
          type="button"
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:scale-110"
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
        >
          {liked ? (
            <HeartFilled className="h-4 w-4 text-accent" />
          ) : (
            <HeartOutline className="h-4 w-4 text-brand-700" />
          )}
        </button>
      </div>

      {/* Details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-brand-950 leading-snug">
            {name}
          </h3>
          <span className="text-sm font-semibold text-brand-950 whitespace-nowrap">
            {price}
          </span>
        </div>
        <p className="text-[12px] text-ink-muted">{category}</p>
      </div>
    </article>
  );
};

export default ProductCard;
