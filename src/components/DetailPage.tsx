import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';
import { Plus, Minus, Heart, Star, CaretDown } from '@phosphor-icons/react';

export const DetailPage: React.FC = () => {
  const {
    selectedProduct,
    addToCart,
    toggleWishlist,
    wishlist,
  } = useShop();

  const [activeImg, setActiveImg] = useState(selectedProduct.images[0]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Accordion toggle states
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    details: true,
    shipping: false,
    reviews: false,
  });

  // Reset values when product changes
  useEffect(() => {
    setActiveImg(selectedProduct.images[0]);
    setSelectedSize(selectedProduct.sizes ? selectedProduct.sizes[0] : 'One Size');
    setSelectedColor(selectedProduct.colors ? selectedProduct.colors[0] : 'Default');
    setQuantity(1);
  }, [selectedProduct]);

  const isWishlisted = wishlist.includes(selectedProduct.id);

  const toggleAccordion = (section: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Get related products matching category (excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id)
    .slice(0, 4);

  return (
    <div className="bg-white py-12 md:py-16 text-left">
      <div className="mx-auto max-w-[1200px] px-4">
        
        {/* Main Detail Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Image Gallery Column (5 cols) */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {/* Main Active Image container (3:4 ratio, overflow hidden, zoom hover) */}
            <div className="w-full aspect-[3/4] overflow-hidden bg-[#F2ECE4] border border-border-warm rounded-card relative group">
              <img
                src={activeImg}
                alt={selectedProduct.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            
            {/* Gallery Thumbnails List (4 max thumbnails below) */}
            {selectedProduct.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(img)}
                    className={`aspect-[3/4] overflow-hidden rounded bg-[#F2ECE4] border transition-all ${
                      activeImg === img ? 'border-accent ring-1 ring-accent' : 'border-border-warm opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information Column (6 cols + 1 spacing offset) */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Category tag */}
            <span className="text-xs uppercase font-semibold tracking-wider text-neutral-muted mb-2">
              {selectedProduct.category} &middot; {selectedProduct.subcategory}
            </span>

            {/* Product Title */}
            <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-neutral-dark mb-3">
              {selectedProduct.name}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-1.5 text-xs text-neutral-muted mb-6">
              <div className="flex items-center text-terracotta">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    weight={i < Math.floor(selectedProduct.rating) ? 'fill' : 'regular'}
                  />
                ))}
              </div>
              <span className="font-mono font-bold text-neutral-dark mt-0.5">
                {selectedProduct.rating.toFixed(1)}
              </span>
              <span>&middot;</span>
              <span className="font-light">({selectedProduct.reviewsCount} customer reviews)</span>
            </div>

            {/* Price (JetBrains Mono) */}
            <div className="flex items-center gap-3 font-mono text-xl font-semibold text-accent mb-6">
              <span>₹{selectedProduct.price}</span>
              {selectedProduct.originalPrice && (
                <>
                  <span className="line-through text-neutral-muted/50 text-base font-normal">
                    ₹{selectedProduct.originalPrice}
                  </span>
                  <span className="text-xs text-terracotta bg-terracotta/5 border border-terracotta/10 px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                    Save {Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Brief Description */}
            <p className="text-sm text-neutral-muted font-light leading-relaxed mb-8 border-b border-border-warm pb-6">
              {selectedProduct.description}
            </p>

            {/* Selection Options (Size, Color, Quantities) */}
            <div className="space-y-6 mb-8">
              {/* Color Select */}
              {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                <div className="flex flex-col space-y-2">
                  <span className="text-xs uppercase tracking-wider text-neutral-muted font-semibold">
                    Color: <span className="text-neutral-dark font-bold font-sans">{selectedColor}</span>
                  </span>
                  <div className="flex gap-2">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-4 py-2 border text-xs font-semibold rounded uppercase tracking-wider transition-all ${
                          selectedColor === c
                            ? 'border-accent bg-accent text-white'
                            : 'border-border-warm hover:bg-secondary text-neutral-muted'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Select */}
              {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                <div className="flex flex-col space-y-2">
                  <span className="text-xs uppercase tracking-wider text-neutral-muted font-semibold">
                    Size: <span className="text-neutral-dark font-bold font-sans">{selectedSize}</span>
                  </span>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-12 h-12 border text-xs font-mono font-semibold flex items-center justify-center rounded transition-all ${
                          selectedSize === s
                            ? 'border-accent bg-accent text-white'
                            : 'border-border-warm hover:bg-secondary text-neutral-dark'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector & Add Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 border-t border-border-warm">
                {/* Stepper qty */}
                <div className="flex items-center justify-between border border-border-warm h-14 px-4 rounded sm:w-36">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-neutral-muted hover:text-accent p-1"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} weight="bold" />
                  </button>
                  <span className="font-mono font-bold text-sm text-neutral-dark">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-neutral-muted hover:text-accent p-1"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} weight="bold" />
                  </button>
                </div>

                {/* Primary Action: Full width Add to Cart */}
                <button
                  onClick={() => addToCart(selectedProduct, selectedSize, selectedColor, quantity)}
                  className="flex-grow bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider h-14 rounded-button transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Add To Cart</span>
                  <span>&middot;</span>
                  <span className="font-mono font-bold">₹{selectedProduct.price * quantity}</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className={`p-4 border border-border-warm rounded flex items-center justify-center hover:bg-secondary transition-colors ${
                    isWishlisted ? 'text-terracotta border-terracotta/20 bg-terracotta/5' : 'text-neutral-dark'
                  }`}
                  aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart size={20} weight={isWishlisted ? 'fill' : 'regular'} />
                </button>
              </div>
            </div>

            {/* Accordion Blocks */}
            <div className="space-y-4 border-t border-border-warm pt-6">
              
              {/* Accordion 1: Description Details */}
              <div className="border-b border-border-warm pb-4">
                <button
                  onClick={() => toggleAccordion('details')}
                  className="w-full flex items-center justify-between font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark py-2"
                >
                  <span>Product Details</span>
                  <CaretDown
                    size={16}
                    className={`transition-transform duration-200 ${openAccordions.details ? 'rotate-180 text-accent' : 'text-neutral-muted'}`}
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openAccordions.details ? 'max-h-60 mt-3 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="list-disc pl-5 space-y-2 text-xs text-neutral-muted font-light leading-relaxed">
                    {selectedProduct.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                    <li>Tailored for circularity and longevity</li>
                  </ul>
                </div>
              </div>

              {/* Accordion 2: Shipping & Returns */}
              <div className="border-b border-border-warm pb-4">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark py-2"
                >
                  <span>Shipping &amp; Returns</span>
                  <CaretDown
                    size={16}
                    className={`transition-transform duration-200 ${openAccordions.shipping ? 'rotate-180 text-accent' : 'text-neutral-muted'}`}
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openAccordions.shipping ? 'max-h-60 mt-3 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-xs text-neutral-muted font-light leading-relaxed">
                    Enjoy complimentary ground shipping on all orders over ₹1500. Shipping methods, transit dates, and custom taxes are estimated at checkout. <br /><br />
                    Returns are accepted within 30 days of shipment receipt, provided labels remain attached and items are unworn and unwashed.
                  </p>
                </div>
              </div>

              {/* Accordion 3: Reviews list */}
              <div className="border-b border-border-warm pb-4">
                <button
                  onClick={() => toggleAccordion('reviews')}
                  className="w-full flex items-center justify-between font-serif text-sm font-bold uppercase tracking-wider text-neutral-dark py-2"
                >
                  <span>Customer Reviews ({selectedProduct.reviewsCount})</span>
                  <CaretDown
                    size={16}
                    className={`transition-transform duration-200 ${openAccordions.reviews ? 'rotate-180 text-accent' : 'text-neutral-muted'}`}
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openAccordions.reviews ? 'max-h-80 mt-3 opacity-100 overflow-y-auto pr-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="border-b border-secondary pb-3 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-neutral-dark">Evelyn M.</span>
                        <span className="text-[10px] text-neutral-muted">2 weeks ago</span>
                      </div>
                      <div className="flex items-center text-terracotta mb-2">
                        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={10} weight="fill" />)}
                      </div>
                      <p className="text-neutral-muted font-light leading-relaxed">
                        "The fabric drape is absolutely gorgeous. Felt so soft right out of the box and tailored perfectly to size. Malli &amp; Co. continues to deliver."
                      </p>
                    </div>
                    <div className="border-b border-secondary pb-3 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-neutral-dark">Jonathan R.</span>
                        <span className="text-[10px] text-neutral-muted">1 month ago</span>
                      </div>
                      <div className="flex items-center text-terracotta mb-2">
                        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={10} weight={i < 4 ? "fill" : "regular"} />)}
                      </div>
                      <p className="text-neutral-muted font-light leading-relaxed">
                        "Outstanding quality materials. Shipping was relatively fast. I took off one star because the shade was slightly warmer than the digital catalog."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Related Products Strip */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-border-warm pt-16">
            <h2 className="font-serif text-2xl font-bold uppercase tracking-tight text-neutral-dark mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
