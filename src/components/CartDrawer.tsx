import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Plus, Minus, Trash, Tag, ShoppingBagOpen } from '@phosphor-icons/react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    discount,
    shippingEstimate,
    cartTotal,
    applyPromo,
    isPromoApplied,
    promoCode,
    setCurrentPage,
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);

  if (!isCartOpen) return null;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const success = applyPromo(promoInput);
    if (success) {
      setPromoInput('');
      setPromoError(false);
    } else {
      setPromoError(true);
    }
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      
      {/* Backdrop blur click wrapper */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-neutral-dark/40 backdrop-blur-sm transition-opacity"
      />

      {/* Slide drawer container */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 text-left animate-slide-in">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-warm">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wide text-neutral-dark flex items-center gap-2">
            <span>Shopping Cart</span>
            <span className="font-mono text-xs bg-secondary text-neutral-dark border border-border-warm px-2 py-0.5 rounded-full">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-neutral-muted hover:text-accent hover:scale-105 active:scale-95 transition-all"
            aria-label="Close cart drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-grow overflow-y-auto px-6 py-4 no-scrollbar">
          {cart.length === 0 ? (
            /* Empty State: Inline SVG + Shop CTA */
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="text-neutral-muted/40 mb-6">
                <ShoppingBagOpen size={72} weight="light" className="text-accent" />
              </div>
              <h3 className="font-serif font-bold text-lg text-neutral-dark mb-2">
                Your cart is empty
              </h3>
              <p className="text-xs text-neutral-muted font-light leading-relaxed max-w-[240px] mb-8">
                Explore our catalog for sustainable fabrics, knitwear, and organic skincare.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCurrentPage('shop');
                }}
                className="bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-button transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            /* Line items list */
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-border-warm pb-5 last:border-b-0"
                >
                  {/* Thumb image */}
                  <div className="w-20 aspect-[3/4] overflow-hidden bg-[#F2ECE4] border border-border-warm rounded flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Description */}
                  <div className="flex-grow flex flex-col">
                    <span className="text-[10px] uppercase font-semibold text-neutral-muted tracking-wider">
                      {item.product.subcategory}
                    </span>
                    <h3 className="font-serif font-bold text-sm text-neutral-dark line-clamp-1 mt-0.5">
                      {item.product.name}
                    </h3>
                    <p className="text-[11px] text-neutral-muted font-mono mt-1">
                      Size: {item.size} &middot; Color: {item.color}
                    </p>

                    {/* Stepper & Trash row */}
                    <div className="flex items-center justify-between mt-auto pt-2">
                      {/* Stepper */}
                      <div className="flex items-center justify-between border border-border-warm h-9 px-3 rounded w-28">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="text-neutral-muted hover:text-accent p-1"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={10} weight="bold" />
                        </button>
                        <span className="font-mono font-bold text-xs text-neutral-dark">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="text-neutral-muted hover:text-accent p-1"
                          aria-label="Increase quantity"
                        >
                          <Plus size={10} weight="bold" />
                        </button>
                      </div>

                      {/* Trash */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-muted hover:text-error p-2 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Item Price */}
                  <div className="text-right">
                    <span className="font-mono text-sm font-semibold text-neutral-dark">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer summary (Sticky at bottom if items exist) */}
        {cart.length > 0 && (
          <div className="border-t border-border-warm bg-secondary p-6 space-y-6">
            
            {/* Promo Code Form */}
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <div className="relative flex-grow">
                <input
                  type="text"
                  placeholder={isPromoApplied ? `Applied: ${promoCode}` : "Promo Code (MALLI30)"}
                  disabled={isPromoApplied}
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    if (promoError) setPromoError(false);
                  }}
                  className="w-full bg-white border border-border-warm text-xs py-2.5 pl-3 pr-8 rounded focus:outline-none focus:border-accent disabled:bg-neutral-muted/10 text-neutral-dark placeholder-neutral-muted"
                />
                <Tag size={14} className="absolute right-3 top-3 text-neutral-muted" />
              </div>
              <button
                type="submit"
                disabled={isPromoApplied || !promoInput}
                className="bg-neutral-dark text-white hover:bg-accent hover:text-white disabled:bg-neutral-muted/30 font-semibold text-[10px] uppercase tracking-wider px-4 rounded transition-colors"
              >
                Apply
              </button>
            </form>
            {promoError && (
              <p className="text-[10px] text-error font-medium animate-fade-in">Invalid discount code.</p>
            )}
            {isPromoApplied && (
              <p className="text-[10px] text-success font-semibold animate-fade-in">Promo discount applied!</p>
            )}

            {/* Subtotal, Shipping, Total lines */}
            <div className="space-y-2 border-b border-border-warm pb-4 text-sm text-neutral-dark">
              <div className="flex justify-between">
                <span className="font-light text-neutral-muted">Subtotal</span>
                <span className="font-mono font-semibold">${cartSubtotal}</span>
              </div>
              
              {isPromoApplied && (
                <div className="flex justify-between text-success">
                  <span className="font-light">Discount ({promoCode === 'MALLI30' ? '30%' : '10%'})</span>
                  <span className="font-mono font-semibold">-${discount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="font-light text-neutral-muted">Shipping</span>
                <span className="font-mono font-semibold">
                  {shippingEstimate === 0 ? 'FREE' : `$${shippingEstimate}`}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="font-serif font-bold text-base text-neutral-dark uppercase tracking-wider">Total</span>
              <span className="font-mono text-lg font-bold text-accent">${cartTotal}</span>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={handleCheckoutClick}
              className="w-full bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider py-4 rounded-button transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <span>Proceed to Checkout</span>
              <span>&rarr;</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
