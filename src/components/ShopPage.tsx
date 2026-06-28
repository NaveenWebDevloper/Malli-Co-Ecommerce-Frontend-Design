import React, { useState, useMemo } from 'react';
import { useShop, type FilterState } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';
import { FadersHorizontal, ArrowLeft, ArrowRight, X, ArrowClockwise } from '@phosphor-icons/react';

const ITEMS_PER_PAGE = 6;

export const ShopPage: React.FC = () => {
  const {
    activeFilters,
    setActiveFilters,
    searchQuery,
    resetFilters,
  } = useShop();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPageNum, setCurrentPageNum] = useState(1);

  // Available unique subcategories based on active category
  const allSubcategories = useMemo(() => {
    const list = products
      .filter((p) => activeFilters.categories.length === 0 || activeFilters.categories.includes(p.category))
      .map((p) => p.subcategory);
    return Array.from(new Set(list));
  }, [activeFilters.categories]);

  // Handle category checkbox toggles
  const handleCategoryToggle = (cat: string) => {
    setActiveFilters((prev) => {
      const categories = prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat];
      return { ...prev, categories, subcategories: [] }; // Reset subcategories on category change
    });
    setCurrentPageNum(1);
  };

  // Handle subcategory checkbox toggles
  const handleSubcategoryToggle = (sub: string) => {
    setActiveFilters((prev) => {
      const subcategories = prev.subcategories.includes(sub)
        ? prev.subcategories.filter((s) => s !== sub)
        : [...prev.subcategories, sub];
      return { ...prev, subcategories };
    });
    setCurrentPageNum(1);
  };

  // Filtered and sorted products
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Text Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }

    // 2. Category Check Filter
    if (activeFilters.categories.length > 0) {
      result = result.filter((p) => activeFilters.categories.includes(p.category));
    }

    // 3. Subcategory Check Filter
    if (activeFilters.subcategories.length > 0) {
      result = result.filter((p) => activeFilters.subcategories.includes(p.subcategory));
    }

    // 4. Price range Filter
    result = result.filter(
      (p) => p.price >= activeFilters.priceRange[0] && p.price <= activeFilters.priceRange[1]
    );

    // 5. Sorting
    if (activeFilters.sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeFilters, searchQuery]);

  // Pagination bounds
  const totalPages = Math.ceil(processedProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPageNum - 1) * ITEMS_PER_PAGE;
    return processedProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [processedProducts, currentPageNum]);

  // Adjust pagination page if bounds shrink
  React.useEffect(() => {
    if (currentPageNum > totalPages) {
      setCurrentPageNum(totalPages);
    }
  }, [totalPages, currentPageNum]);

  const handlePageChange = (pageNum: number) => {
    setCurrentPageNum(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFiltersCount =
    activeFilters.categories.length +
    activeFilters.subcategories.length +
    (activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < 800 ? 1 : 0);

  const FilterSidebarContent = () => (
    <div className="flex flex-col space-y-8">
      {/* Category Checkboxes */}
      <div>
        <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-4 pb-2 border-b border-border-warm">
          Categories
        </h3>
        <div className="flex flex-col space-y-3">
          {['women', 'kids'].map((cat) => (
            <label key={cat} className="flex items-center gap-3 text-sm text-neutral-muted hover:text-accent cursor-pointer capitalize">
              <input
                type="checkbox"
                checked={activeFilters.categories.includes(cat)}
                onChange={() => handleCategoryToggle(cat)}
                className="w-4 h-4 rounded border-border-warm text-accent focus:ring-accent accent-accent"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Subcategory Checkboxes */}
      {allSubcategories.length > 0 && (
        <div>
          <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-4 pb-2 border-b border-border-warm">
            Types
          </h3>
          <div className="flex flex-col space-y-3 max-h-48 overflow-y-auto pr-2 no-scrollbar">
            {allSubcategories.map((sub) => (
              <label key={sub} className="flex items-center gap-3 text-sm text-neutral-muted hover:text-accent cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeFilters.subcategories.includes(sub)}
                  onChange={() => handleSubcategoryToggle(sub)}
                  className="w-4 h-4 rounded border-border-warm text-accent focus:ring-accent accent-accent"
                />
                <span>{sub}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div>
        <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-4 pb-2 border-b border-border-warm">
          Max Price
        </h3>
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between text-xs font-mono font-semibold">
            <span>$0</span>
            <span className="text-accent">${activeFilters.priceRange[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max="800"
            step="10"
            value={activeFilters.priceRange[1]}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              setActiveFilters((prev) => ({ ...prev, priceRange: [prev.priceRange[0], val] }));
              setCurrentPageNum(1);
            }}
            className="w-full h-1 bg-border-warm rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>
      </div>

      {/* Clear Button */}
      {activeFiltersCount > 0 && (
        <button
          onClick={resetFilters}
          className="w-full flex items-center justify-center gap-2 border border-border-warm hover:bg-neutral-dark hover:text-white text-xs uppercase tracking-wider py-3 transition-colors rounded"
        >
          <ArrowClockwise size={14} />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-white min-h-screen py-10">
      <div className="mx-auto max-w-[1200px] px-4">
        
        {/* Page Title & Active Status */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-border-warm pb-6 mb-8 gap-4 text-left">
          <div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-neutral-dark">
              Shop Collection
            </h1>
            <p className="text-xs text-neutral-muted mt-1 font-light">
              Showing {processedProducts.length} premium crafted products
            </p>
          </div>

          {/* Top Sort Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-xs uppercase tracking-wider text-neutral-muted whitespace-nowrap font-medium">Sort By:</span>
            <select
              value={activeFilters.sort}
              onChange={(e) => {
                const sort = e.target.value as FilterState['sort'];
                setActiveFilters((prev) => ({ ...prev, sort }));
                setCurrentPageNum(1);
              }}
              className="bg-transparent border border-border-warm rounded text-xs py-2 px-3 focus:outline-none focus:border-accent text-neutral-dark font-medium"
            >
              <option value="featured">Featured Favorites</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            
            {/* Mobile Filter Button trigger */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden ml-auto flex items-center gap-1.5 border border-border-warm px-4 py-2 text-xs uppercase tracking-wider rounded font-semibold text-neutral-dark"
            >
              <FadersHorizontal size={14} />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="bg-accent text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-mono">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden md:block col-span-1 border-r border-border-warm pr-6 text-left">
            <FilterSidebarContent />
          </aside>

          {/* Main Product Listing Area */}
          <main className="col-span-1 md:col-span-3">
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-20 bg-secondary rounded-card border border-border-warm">
                <p className="font-serif text-lg text-neutral-muted mb-2">No matching products found</p>
                <p className="text-xs text-neutral-muted/70 mb-6 font-light">Try loosening your search terms or filter constraints.</p>
                <button
                  onClick={resetFilters}
                  className="bg-accent text-white hover:bg-hover-dark px-6 py-2.5 text-xs uppercase tracking-wider rounded font-medium transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                {/* 3-Column Listing Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Numbered Pagination (prev/next, no load-more infinite scroll) */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center mt-16 gap-2">
                    {/* Prev Arrow */}
                    <button
                      onClick={() => handlePageChange(currentPageNum - 1)}
                      disabled={currentPageNum === 1}
                      className="p-3 border border-border-warm rounded text-neutral-dark hover:bg-secondary disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                      aria-label="Previous page"
                    >
                      <ArrowLeft size={14} weight="bold" />
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pNum = idx + 1;
                      return (
                        <button
                          key={pNum}
                          onClick={() => handlePageChange(pNum)}
                          className={`w-10 h-10 border text-xs font-mono font-semibold transition-all rounded ${
                            currentPageNum === pNum
                              ? 'bg-accent border-accent text-white'
                              : 'border-border-warm text-neutral-dark hover:bg-secondary'
                          }`}
                        >
                          {pNum}
                        </button>
                      );
                    })}

                    {/* Next Arrow */}
                    <button
                      onClick={() => handlePageChange(currentPageNum + 1)}
                      disabled={currentPageNum === totalPages}
                      className="p-3 border border-border-warm rounded text-neutral-dark hover:bg-secondary disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                      aria-label="Next page"
                    >
                      <ArrowRight size={14} weight="bold" />
                    </button>
                  </div>
                )}
              </>
            )}
          </main>

        </div>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
          {/* Backdrop Blur */}
          <div 
            onClick={() => setIsMobileFilterOpen(false)}
            className="absolute inset-0 bg-neutral-dark/40 backdrop-blur-sm"
          />
          
          {/* Slider Drawer */}
          <div className="relative w-80 bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col text-left animate-slide-in">
            <div className="flex items-center justify-between border-b border-border-warm pb-4 mb-6">
              <h2 className="font-serif text-lg font-bold uppercase text-neutral-dark flex items-center gap-2">
                <FadersHorizontal size={18} />
                <span>Filter &amp; Sort</span>
              </h2>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 text-neutral-muted hover:text-accent transition-colors"
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            
            <FilterSidebarContent />
          </div>
        </div>
      )}
    </div>
  );
};
