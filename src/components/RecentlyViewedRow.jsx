import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export function RecentlyViewedRow({ excludeId = null }) {
  const { t, recentlyViewed, products: PRODUCTS } = useStore();

  const items = (recentlyViewed || [])
    .filter((id) => id !== excludeId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 6);

  if (items.length === 0) return null;

  return (
    <section className="py-10 lg:py-14 border-t border-line">
      <div className="max-w-content mx-auto px-4 md:px-6 space-y-5">
        <h2 className="heading-3 font-display text-primary">
          {t.home.recentlyViewedTitle}
        </h2>

        {/* Mobile: horizontal snap scroll; Desktop: 4 columns */}
        <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 no-scrollbar">
          {items.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[68vw] sm:w-[235px] md:w-auto min-w-0"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
