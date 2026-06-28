import React, { useState, useEffect } from 'react';
import { useShop, type PageType } from '../context/ShopContext';
import { List, X, MagnifyingGlass, Heart, User, ShoppingBag, CaretDown } from '@phosphor-icons/react';

export const Header: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setActiveFilters,
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Monitor scroll for shrinking header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync local search when search query changes globally (e.g. filters reset)
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setActiveFilters((prev) => ({ ...prev, categories: [] })); // Reset category filter on text search
    setCurrentPage('shop');
  };

  const handleNavClick = (page: PageType) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  const selectCategory = (category: string) => {
    setActiveFilters((prev) => ({ ...prev, categories: [category] }));
    setCurrentPage('shop');
    setIsCategoriesDropdownOpen(false);
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-accent text-white py-2 px-4 text-center text-xs font-medium tracking-wider flex items-center justify-center gap-1">
        <span>30% OFF STOREWIDE — LIMITED TIME!</span>
        <button 
          onClick={() => handleNavClick('shop')}
          className="underline hover:text-secondary transition-colors"
        >
          Shop Now &rarr;
        </button>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b border-border-warm bg-white/95 backdrop-blur-md ${
          isScrolled ? 'h-16 shadow-warm' : 'h-20'
        }`}
      >
        <div className="mx-auto max-w-[1200px] h-full px-4 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavClick('home')}
              className="font-serif text-2xl lg:text-3xl font-bold text-accent tracking-wider hover:opacity-85 transition-opacity"
            >
              Malli &amp; Co.
            </button>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-neutral-dark">
            <button
              onClick={() => handleNavClick('home')}
              className={`hover:opacity-70 transition-opacity ${currentPage === 'home' ? 'border-b-2 border-accent pb-1' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className={`hover:opacity-70 transition-opacity ${currentPage === 'shop' ? 'border-b-2 border-accent pb-1' : ''}`}
            >
              Shop
            </button>
            
            {/* Categories Dropdown Container */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
                onClick={() => setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen)}
                className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              >
                Categories <CaretDown size={14} />
              </button>
              {isCategoriesDropdownOpen && (
                <div
                  onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
                  className="absolute left-0 mt-2 w-48 bg-white border border-border-warm shadow-lg py-2 flex flex-col z-50 text-left"
                >
                  {['women', 'kids'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => selectCategory(cat)}
                      className="px-4 py-2 hover:bg-secondary text-sm capitalize text-left text-neutral-dark transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button
              onClick={() => {
                handleNavClick('home');
                setTimeout(() => {
                  document.getElementById('latest-blogs')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="hover:opacity-70 transition-opacity"
            >
              Blogs
            </button>
          </nav>

          {/* Search Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center relative w-64 h-9 border-b border-border-warm focus-within:border-accent transition-colors"
          >
            <input
              type="text"
              placeholder="Search Products"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-transparent text-sm pl-2 pr-8 focus:outline-none placeholder-neutral-muted"
            />
            <button type="submit" className="absolute right-2 text-neutral-muted hover:text-accent transition-colors">
              <MagnifyingGlass size={18} />
            </button>
          </form>

          {/* Action Icons */}
          <div className="flex items-center space-x-5">
            {/* Search Toggle (mobile/tablet) */}
            <form onSubmit={handleSearchSubmit} className="lg:hidden flex items-center relative border-b border-border-warm max-w-36 h-8">
              <input
                type="text"
                placeholder="Search..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-transparent text-xs pl-1 pr-6 focus:outline-none placeholder-neutral-muted"
              />
              <button type="submit" className="absolute right-1 text-neutral-muted hover:text-accent">
                <MagnifyingGlass size={14} />
              </button>
            </form>

            {/* Wishlist */}
            <button
              onClick={() => {
                setActiveFilters((prev) => ({ ...prev, categories: [] }));
                setCurrentPage('shop');
                // Auto filter by wishlist items in a realistic way by matching product ids
                // (Handled internally in ShopPage by checking if product is in wishlist)
                alert(`Wishlist has ${wishlist.length} item(s). Click on the Heart icons to manage!`);
              }}
              className="relative text-neutral-dark hover:text-accent transition-colors p-1"
              aria-label="Wishlist"
            >
              <Heart size={22} weight={wishlist.length > 0 ? 'fill' : 'regular'} className={wishlist.length > 0 ? 'text-terracotta' : ''} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Account Profile Mock */}
            <button
              onClick={() => alert('Account authentication portal - Coming Soon!')}
              className="text-neutral-dark hover:text-accent transition-colors hidden sm:block p-1"
              aria-label="Account"
            >
              <User size={22} />
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-neutral-dark hover:text-accent transition-colors p-1"
              aria-label="Cart"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-neutral-dark hover:text-accent transition-colors p-1"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[104px] z-30 bg-white border-t border-border-warm flex flex-col p-6 animate-fade-in md:hidden">
          <nav className="flex flex-col space-y-6 text-lg font-medium text-neutral-dark">
            <button onClick={() => handleNavClick('home')} className="text-left py-2 border-b border-secondary">
              Home
            </button>
            <button onClick={() => handleNavClick('shop')} className="text-left py-2 border-b border-secondary">
              Shop
            </button>
            
            {/* Mobile Categories list */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider text-neutral-muted">Shop Categories</span>
              <div className="grid grid-cols-2 gap-2 pl-2">
                {['women', 'kids'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => selectCategory(cat)}
                    className="text-left py-1 text-sm capitalize text-neutral-muted hover:text-accent transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                handleNavClick('home');
                setTimeout(() => {
                  document.getElementById('latest-blogs')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-left py-2 border-b border-secondary"
            >
              Latest Blogs
            </button>
            <button
              onClick={() => alert('Account portal is currently offline.')}
              className="text-left py-2 flex items-center gap-2"
            >
              <User size={20} /> My Account
            </button>
          </nav>
        </div>
      )}
    </>
  );
};
