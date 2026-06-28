import React from 'react';
import { useShop } from '../context/ShopContext';

interface CategoryItem {
  name: string;
  count: string;
  slug: string;
  image: string;
}

export const TopCategories: React.FC = () => {
  const { setActiveFilters, setCurrentPage } = useShop();

  const categories: CategoryItem[] = [
    {
      name: "Men's Tailoring",
      count: "8+ Collections",
      slug: "men",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=500"
    },
    {
      name: "Kids Wear",
      count: "9+ Collections",
      slug: "kids",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=500"
    }
  ];

  const handleCategoryClick = (slug: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      categories: [slug],
      subcategories: [], // Reset subcategories
    }));
    setCurrentPage('shop');
  };

  return (
    <section className="py-16 bg-white border-b border-border-warm">
      <div className="mx-auto max-w-[1200px] px-4">
        {/* Header Block */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-neutral-dark tracking-tight mb-2">
            Top Categories
          </h2>
          <p className="text-xs text-neutral-muted font-light tracking-wide uppercase">
            Curated fabrics tailored for gentlemen and children
          </p>
        </div>

        {/* Centered Large Oval Row */}
        <div className="flex flex-wrap justify-center gap-10 md:gap-16 mt-8">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleCategoryClick(cat.slug)}
              className="w-[240px] sm:w-[280px] text-center group cursor-pointer focus:outline-none"
            >
              {/* Oval Image Frame */}
              <div className="category-oval relative border border-border-warm shadow-sm hover:shadow-warm transition-shadow duration-300">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Float Badge Box inside the bottom part of the oval */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] bg-white/95 backdrop-blur-sm py-3 px-4 rounded-full border border-border-warm shadow-md text-center">
                  <h3 className="font-serif text-xs sm:text-sm font-bold uppercase text-neutral-dark tracking-wider">
                    {cat.name}
                  </h3>
                  <p className="font-mono text-[9px] text-neutral-muted mt-0.5 font-semibold">
                    {cat.count}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
