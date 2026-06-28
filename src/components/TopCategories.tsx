import React, { useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';

interface CategoryItem {
  name: string;
  count: string;
  slug: string;
  image: string;
}

export const TopCategories: React.FC = () => {
  const { setActiveFilters, setCurrentPage } = useShop();
  const sliderRef = useRef<HTMLDivElement>(null);

  const categories: CategoryItem[] = [
    {
      name: "Women",
      count: "12+ Collections",
      slug: "women",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500"
    },
    {
      name: "Saree",
      count: "5+ Collections",
      slug: "women", // sarees are listed under women in our dataset subcategory
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=500"
    },
    {
      name: "Jackets",
      count: "6+ Collections",
      slug: "women",
      image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=500"
    },
    {
      name: "Kids Wear",
      count: "9+ Collections",
      slug: "kids",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=500"
    }
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 300;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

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
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-neutral-dark tracking-tight">
            Top Categories
          </h2>
          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleScroll('left')}
              className="p-3.5 rounded-full border border-border-warm text-neutral-dark hover:bg-secondary active:scale-95 transition-all"
              aria-label="Scroll left"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-3.5 rounded-full border border-border-warm text-neutral-dark hover:bg-secondary active:scale-95 transition-all"
              aria-label="Scroll right"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider Wrapper */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4 px-2"
        >
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleCategoryClick(cat.slug)}
              className="flex-shrink-0 w-[200px] text-center group cursor-pointer"
            >
              {/* Oval Image Frame */}
              <div className="category-oval relative border border-border-warm shadow-sm hover:shadow-md transition-shadow duration-300">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Float Badge Box inside the bottom part of the oval */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white/95 backdrop-blur-sm py-2 px-3 rounded-full border border-border-warm shadow-md text-center">
                  <h3 className="font-serif text-xs font-bold uppercase text-neutral-dark tracking-wider">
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
