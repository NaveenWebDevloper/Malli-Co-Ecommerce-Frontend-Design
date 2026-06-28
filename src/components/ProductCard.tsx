import React from 'react';
import type { Product } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Heart, Star, ShoppingCart } from '@phosphor-icons/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, setSelectedProduct, setCurrentPage } = useShop();

  const isWishlisted = wishlist.includes(product.id);

  const handleCardClick = () => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  return (
    <div className="group relative bg-white flex flex-col h-full rounded-card overflow-hidden shadow-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-300">
      
      {/* Image Gallery Container (3:4 ratio) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2ECE4]">
        <button
          onClick={handleCardClick}
          className="w-full h-full block focus:outline-none"
          aria-label={`View details of ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </button>

        {/* Top-Left Corner Badge (Rectangular, not circular) */}
        {product.tag && (
          <div className="absolute top-3 left-0 bg-accent text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 shadow-sm">
            {product.tag}
          </div>
        )}

        {/* Top-Right Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-neutral-dark hover:text-terracotta hover:scale-105 active:scale-95 shadow-sm transition-all z-10"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart 
            size={18} 
            weight={isWishlisted ? "fill" : "regular"} 
            className={isWishlisted ? "text-terracotta" : ""}
          />
        </button>

        {/* Hover Quick Add Action Bar Overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/95 backdrop-blur-sm py-2 px-3 flex items-center justify-between border-t border-border-warm shadow-md">
          <button
            onClick={() => handleCardClick()}
            className="text-xs font-semibold uppercase text-neutral-dark hover:text-accent transition-colors"
          >
            Quick View
          </button>
          <button
            onClick={() => addToCart(product, product.sizes ? product.sizes[0] : 'One Size', product.colors ? product.colors[0] : 'Default')}
            className="text-xs font-semibold uppercase text-accent hover:text-neutral-dark transition-colors flex items-center gap-1"
          >
            <span>+ Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-4 flex-grow flex flex-col text-left">
        {/* Rating Row */}
        <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-muted mb-1">
          <Star size={12} weight="fill" className="text-terracotta" />
          <span className="font-mono">{product.rating.toFixed(1)}</span>
          <span className="text-[9px] text-neutral-muted/60">({product.reviewsCount} reviews)</span>
        </div>

        {/* Category Label */}
        <span className="text-[10px] uppercase tracking-wider text-neutral-muted font-light mb-1">
          {product.category} &middot; {product.subcategory}
        </span>

        {/* Title */}
        <button
          onClick={handleCardClick}
          className="font-serif font-bold text-base text-neutral-dark hover:text-accent text-left mb-2 line-clamp-1 hover:underline transition-all"
        >
          {product.name}
        </button>

        {/* Pricing Info (JetBrains Mono) */}
        <div className="flex items-center gap-2 mb-4 font-mono text-sm">
          <span className="font-semibold text-accent">${product.price}</span>
          {product.originalPrice && (
            <>
              <span className="line-through text-neutral-muted/50">${product.originalPrice}</span>
              <span className="text-[10px] text-terracotta font-semibold">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </>
          )}
        </div>

        {/* Solid Add to Cart Button (Footer style in card) */}
        <button
          onClick={() => addToCart(product, product.sizes ? product.sizes[0] : 'One Size', product.colors ? product.colors[0] : 'Default')}
          className="mt-auto w-full bg-accent text-white hover:bg-hover-dark font-medium text-xs uppercase tracking-wider py-3 px-4 rounded-button transition-colors flex items-center justify-center gap-2 shadow-sm focus:ring-2 focus:ring-accent/20"
        >
          <ShoppingCart size={14} weight="bold" />
          <span>Add To Cart</span>
        </button>
      </div>
    </div>
  );
};
