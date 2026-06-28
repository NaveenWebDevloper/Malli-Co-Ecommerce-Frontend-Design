import React from 'react';
import { Hero } from './Hero';
import { TopCategories } from './TopCategories';
import { ValueBar } from './ValueBar';
import { ProductCard } from './ProductCard';
import { Blogs } from './Blogs';
import { Newsletter } from './Newsletter';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ArrowRight } from '@phosphor-icons/react';

export const Homepage: React.FC = () => {
  const { setCurrentPage, setActiveFilters } = useShop();

  // Filter out products marked as trending (or get first 8 products as featured items)
  const featuredProducts = products.filter(p => p.trending).slice(0, 8);

  const handleViewAll = () => {
    setActiveFilters((prev) => ({
      ...prev,
      categories: [],
      subcategories: [],
      priceRange: [0, 800],
    }));
    setCurrentPage('shop');
  };

  return (
    <div className="animate-fade-in">
      {/* Editorial Hero Banner */}
      <Hero />

      {/* Categories Horizontal Slider */}
      <TopCategories />

      {/* Featured Products Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-4">
          
          {/* Header Description */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold uppercase font-serif text-neutral-dark tracking-tight mb-4">
              New Arrivals
            </h2>
            <p className="text-sm text-neutral-muted font-light leading-relaxed">
              Curated wardrobe classics made from sustainably harvested fibers and formulated clean beauty essentials designed to wear beautifully over time.
            </p>
          </div>

          {/* Product Card Grid (4-column desktop, 2-column tablet, 1-column mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Bottom CTA for full catalog */}
          <div className="text-center mt-16">
            <button
              onClick={handleViewAll}
              className="inline-flex items-center gap-2 border border-neutral-dark hover:bg-neutral-dark hover:text-white text-neutral-dark font-semibold text-xs uppercase tracking-widest px-10 py-4 transition-all duration-300 rounded-button shadow-sm"
            >
              <span>View Full Collection</span>
              <ArrowRight size={14} weight="bold" />
            </button>
          </div>

        </div>
      </section>

      {/* Value Proposition Bar */}
      <ValueBar />

      {/* Latest Editorial Articles */}
      <Blogs />

      {/* Newsletter Block */}
      <Newsletter />
    </div>
  );
};
