import React from 'react';
import { useShop, type PageType } from '../context/ShopContext';
import { FacebookLogo, InstagramLogo, PinterestLogo, TwitterLogo } from '@phosphor-icons/react';

export const Footer: React.FC = () => {
  const { setCurrentPage, setActiveFilters } = useShop();

  const handleNav = (page: PageType) => {
    setCurrentPage(page);
  };

  const handleCategoryNav = (cat: string) => {
    setActiveFilters((prev) => ({ ...prev, categories: [cat], subcategories: [] }));
    setCurrentPage('shop');
  };

  return (
    <footer className="bg-secondary text-neutral-dark pt-16 pb-8 border-t border-border-warm text-left">
      <div className="mx-auto max-w-[1200px] px-4">
        
        {/* Five-Column Links Block */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand & Social Column */}
          <div className="col-span-2 md:col-span-1 flex flex-col space-y-4">
            <h3 className="font-serif text-xl font-bold tracking-wider text-accent uppercase">
              Malli &amp; Co.
            </h3>
            <p className="text-xs text-neutral-muted font-light leading-relaxed">
              We stand for the truth in craftsmanship—weaving fine yarns and mixing botanicals into premium staples for modern, slow living.
            </p>
            {/* Social Icons (SVG line styles) */}
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 bg-white hover:bg-accent hover:text-white border border-border-warm rounded-full transition-colors" aria-label="Facebook">
                <FacebookLogo size={16} />
              </a>
              <a href="#" className="p-2 bg-white hover:bg-accent hover:text-white border border-border-warm rounded-full transition-colors" aria-label="Instagram">
                <InstagramLogo size={16} />
              </a>
              <a href="#" className="p-2 bg-white hover:bg-accent hover:text-white border border-border-warm rounded-full transition-colors" aria-label="Pinterest">
                <PinterestLogo size={16} />
              </a>
              <a href="#" className="p-2 bg-white hover:bg-accent hover:text-white border border-border-warm rounded-full transition-colors" aria-label="Twitter">
                <TwitterLogo size={16} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="flex flex-col space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-1">
              Shop
            </h4>
            <ul className="space-y-2 text-xs text-neutral-muted font-light">
              <li><button onClick={() => handleCategoryNav('women')} className="hover:text-accent hover:underline transition-colors">Women's Collection</button></li>
              <li><button onClick={() => handleCategoryNav('kids')} className="hover:text-accent hover:underline transition-colors">Kids Wear</button></li>
            </ul>
          </div>

          {/* Discover Column */}
          <div className="flex flex-col space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-1">
              Discover
            </h4>
            <ul className="space-y-2 text-xs text-neutral-muted font-light">
              <li><button onClick={() => handleNav('shop')} className="hover:text-accent hover:underline transition-colors">New Arrivals</button></li>
              <li><button onClick={() => handleNav('shop')} className="hover:text-accent hover:underline transition-colors">Best Sellers</button></li>
              <li><button onClick={() => handleNav('shop')} className="hover:text-accent hover:underline transition-colors">Trending Now</button></li>
              <li><button onClick={() => alert('Sign up portal')} className="hover:text-accent hover:underline transition-colors">Artisan Stories</button></li>
              <li><button onClick={() => alert('Lookbook 2026')} className="hover:text-accent hover:underline transition-colors">Season Lookbook</button></li>
            </ul>
          </div>

          {/* Help Column */}
          <div className="flex flex-col space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-1">
              Help
            </h4>
            <ul className="space-y-2 text-xs text-neutral-muted font-light">
              <li><button onClick={() => alert('Support Live Chat')} className="hover:text-accent hover:underline transition-colors">Live Support Chat</button></li>
              <li><button onClick={() => alert('Help Center')} className="hover:text-accent hover:underline transition-colors">Help Center & FAQ</button></li>
              <li><button onClick={() => alert('Order Tracker')} className="hover:text-accent hover:underline transition-colors">Track Your Order</button></li>
              <li><button onClick={() => alert('Returns portal')} className="hover:text-accent hover:underline transition-colors">Shipping & Returns</button></li>
              <li><button onClick={() => alert('Size Chart')} className="hover:text-accent hover:underline transition-colors">Sizing Guidelines</button></li>
            </ul>
          </div>

          {/* Information Column */}
          <div className="flex flex-col space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark mb-1">
              Information
            </h4>
            <ul className="space-y-2 text-xs text-neutral-muted font-light">
              <li><button onClick={() => handleNav('home')} className="hover:text-accent hover:underline transition-colors">About Malli &amp; Co.</button></li>
              <li><button onClick={() => alert('History page')} className="hover:text-accent hover:underline transition-colors">Our History & Craft</button></li>
              <li><button onClick={() => {
                handleNav('home');
                setTimeout(() => {
                  document.getElementById('latest-blogs')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }} className="hover:text-accent hover:underline transition-colors">Editorial Journal</button></li>
              <li><button onClick={() => alert('Store finder')} className="hover:text-accent hover:underline transition-colors">Retail Locations</button></li>
              <li><button onClick={() => alert('Contact portal')} className="hover:text-accent hover:underline transition-colors">Work With Us</button></li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-border-warm pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Payment Methods row (inline SVGs representation) */}
          <div className="flex flex-col text-center md:text-left gap-2">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-muted">
              Payment Methods
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {/* Visa Badge */}
              <div className="w-11 h-7 border border-border-warm bg-white rounded flex items-center justify-center font-mono text-[9px] font-bold text-blue-900 shadow-sm" title="Visa">
                VISA
              </div>
              {/* MC Badge */}
              <div className="w-11 h-7 border border-border-warm bg-white rounded flex items-center justify-center font-mono text-[9px] font-bold text-red-600 shadow-sm" title="Mastercard">
                MC
              </div>
              {/* Amex Badge */}
              <div className="w-11 h-7 border border-border-warm bg-white rounded flex items-center justify-center font-mono text-[9px] font-bold text-teal-600 shadow-sm" title="Amex">
                AMEX
              </div>
              {/* Paypal Badge */}
              <div className="w-11 h-7 border border-border-warm bg-white rounded flex items-center justify-center font-mono text-[9px] font-bold text-blue-500 shadow-sm" title="PayPal">
                PP
              </div>
              {/* Apple Pay Badge */}
              <div className="w-11 h-7 border border-border-warm bg-white rounded flex items-center justify-center font-mono text-[9px] font-bold text-neutral-800 shadow-sm" title="Apple Pay">
                APay
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="text-center md:text-right">
            <p className="text-[11px] text-neutral-muted font-light">
              Copyright &copy; 2026 Malli &amp; Co. All rights reserved. Crafted for slow living.
            </p>
            <p className="text-[9px] text-neutral-muted/50 mt-1">
              Privacy Policy &middot; Terms &amp; Conditions &middot; Accessibility Policy
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};
