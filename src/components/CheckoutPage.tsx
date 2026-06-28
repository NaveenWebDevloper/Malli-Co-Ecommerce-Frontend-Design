import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShieldCheck, ArrowLeft, CheckCircle, CreditCard, Airplane } from '@phosphor-icons/react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    discount,
    shippingEstimate,
    cartTotal,
    isPromoApplied,
    promoCode,
    clearCart,
    setCurrentPage,
  } = useShop();

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-20 text-center text-left">
        <h2 className="font-serif text-2xl font-bold uppercase text-neutral-dark mb-4">Your cart is empty</h2>
        <p className="text-xs text-neutral-muted mb-8 font-light">Add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-button transition-colors"
        >
          Return To Shop
        </button>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required.';
    }
    if (!formData.firstName) newErrors.firstName = 'First name is required.';
    if (!formData.lastName) newErrors.lastName = 'Last name is required.';
    if (!formData.address) newErrors.address = 'Street address is required.';
    if (!formData.city) newErrors.city = 'City is required.';
    if (!formData.postalCode) newErrors.postalCode = 'Postal code is required.';
    
    // Simple credit card checks
    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Provide a 16-digit card number.';
    }
    if (!formData.cardExpiry || !/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) {
      newErrors.cardExpiry = 'Expiry date must be MM/YY.';
    }
    if (!formData.cardCvc || formData.cardCvc.length < 3) {
      newErrors.cardCvc = 'Provide a 3-digit CVC.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate order processing
      const randomOrderId = 'HQ' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(randomOrderId);
      setIsSuccess(true);
      clearCart();
    }
  };

  if (isSuccess) {
    return (
      <div className="mx-auto max-w-[600px] px-4 py-16 text-center animate-fade-in">
        <div className="flex flex-col items-center justify-center bg-secondary border border-border-warm rounded-card p-8 shadow-sm">
          <CheckCircle size={64} weight="fill" className="text-accent mb-6" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase text-neutral-dark mb-2">
            Order Confirmed
          </h2>
          <p className="font-mono text-sm text-accent font-semibold tracking-wider mb-6">
            ID: {orderId}
          </p>
          <p className="text-sm text-neutral-muted font-light leading-relaxed max-w-sm mb-8">
            Thank you for purchasing with Malli &amp; Co. We have emailed your invoice receipt, and your shipping confirmation will arrive as soon as our artisan weavers wrap your parcel.
          </p>
          
          <button
            onClick={() => setCurrentPage('home')}
            className="w-full bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider py-4 rounded-button transition-colors shadow-md"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 md:py-16 text-left">
      <div className="mx-auto max-w-[1200px] px-4">
        
        {/* Navigation Breadcrumb */}
        <button
          onClick={() => setCurrentPage('shop')}
          className="flex items-center gap-1 text-xs font-semibold uppercase text-neutral-muted hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft size={12} weight="bold" />
          <span>Back to catalog</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Columns (7 cols) */}
          <form 
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-10"
          >
            
            {/* Contact details */}
            <div>
              <h2 className="font-serif text-lg font-bold uppercase text-neutral-dark mb-6 pb-2 border-b border-border-warm">
                Contact Information
              </h2>
              <div className="relative w-full">
                <input
                  type="email"
                  name="email"
                  placeholder=" "
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                    errors.email ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                  }`}
                  id="checkout-email"
                />
                <label 
                  htmlFor="checkout-email"
                  className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                >
                  Email Address
                </label>
                {errors.email && <p className="text-[10px] text-error mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h2 className="font-serif text-lg font-bold uppercase text-neutral-dark mb-6 pb-2 border-b border-border-warm">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                {/* First name */}
                <div className="relative">
                  <input
                    type="text"
                    name="firstName"
                    placeholder=" "
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.firstName ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-firstName"
                  />
                  <label 
                    htmlFor="checkout-firstName"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    First Name
                  </label>
                  {errors.firstName && <p className="text-[10px] text-error mt-1">{errors.firstName}</p>}
                </div>

                {/* Last name */}
                <div className="relative">
                  <input
                    type="text"
                    name="lastName"
                    placeholder=" "
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.lastName ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-lastName"
                  />
                  <label 
                    htmlFor="checkout-lastName"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    Last Name
                  </label>
                  {errors.lastName && <p className="text-[10px] text-error mt-1">{errors.lastName}</p>}
                </div>
              </div>

              {/* Address details */}
              <div className="relative w-full mb-6">
                <input
                  type="text"
                  name="address"
                  placeholder=" "
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                    errors.address ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                  }`}
                  id="checkout-address"
                />
                <label 
                  htmlFor="checkout-address"
                  className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                >
                  Street Address &amp; Apartment
                </label>
                {errors.address && <p className="text-[10px] text-error mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* City */}
                <div className="relative">
                  <input
                    type="text"
                    name="city"
                    placeholder=" "
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.city ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-city"
                  />
                  <label 
                    htmlFor="checkout-city"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    City
                  </label>
                  {errors.city && <p className="text-[10px] text-error mt-1">{errors.city}</p>}
                </div>

                {/* Postal Code */}
                <div className="relative">
                  <input
                    type="text"
                    name="postalCode"
                    placeholder=" "
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.postalCode ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-postalCode"
                  />
                  <label 
                    htmlFor="checkout-postalCode"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    Postal / ZIP Code
                  </label>
                  {errors.postalCode && <p className="text-[10px] text-error mt-1">{errors.postalCode}</p>}
                </div>
              </div>
            </div>

            {/* Payment forms */}
            <div>
              <h2 className="font-serif text-lg font-bold uppercase text-neutral-dark mb-6 pb-2 border-b border-border-warm flex items-center gap-2">
                <CreditCard size={18} />
                <span>Credit Card Details</span>
              </h2>
              
              <div className="relative w-full mb-6">
                <input
                  type="text"
                  name="cardNumber"
                  placeholder=" "
                  maxLength={19}
                  value={formData.cardNumber}
                  onChange={(e) => {
                    // Auto spaces in card number representation
                    const value = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                    setFormData((prev) => ({ ...prev, cardNumber: value }));
                    if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: '' }));
                  }}
                  className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                    errors.cardNumber ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                  }`}
                  id="checkout-cardNumber"
                />
                <label 
                  htmlFor="checkout-cardNumber"
                  className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                >
                  Card Number
                </label>
                {errors.cardNumber && <p className="text-[10px] text-error mt-1">{errors.cardNumber}</p>}
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Card Expiry */}
                <div className="relative">
                  <input
                    type="text"
                    name="cardExpiry"
                    placeholder=" "
                    maxLength={5}
                    value={formData.cardExpiry}
                    onChange={(e) => {
                      let val = e.target.value;
                      if (val.length === 2 && !val.includes('/')) {
                        val = val + '/';
                      }
                      setFormData((prev) => ({ ...prev, cardExpiry: val }));
                      if (errors.cardExpiry) setErrors((prev) => ({ ...prev, cardExpiry: '' }));
                    }}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.cardExpiry ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-cardExpiry"
                  />
                  <label 
                    htmlFor="checkout-cardExpiry"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    Expiry (MM/YY)
                  </label>
                  {errors.cardExpiry && <p className="text-[10px] text-error mt-1">{errors.cardExpiry}</p>}
                </div>

                {/* Card CVC */}
                <div className="relative">
                  <input
                    type="password"
                    name="cardCvc"
                    placeholder=" "
                    maxLength={3}
                    value={formData.cardCvc}
                    onChange={handleInputChange}
                    className={`pt-5 pb-1.5 w-full bg-transparent border-b-2 outline-none floating-label-input text-sm text-neutral-dark transition-colors ${
                      errors.cardCvc ? 'border-error focus:border-error' : 'border-border-warm focus:border-accent'
                    }`}
                    id="checkout-cardCvc"
                  />
                  <label 
                    htmlFor="checkout-cardCvc"
                    className="absolute left-0 text-sm pointer-events-none transition-all duration-200 uppercase tracking-widest text-xs font-semibold text-neutral-muted/70"
                  >
                    CVC
                  </label>
                  {errors.cardCvc && <p className="text-[10px] text-error mt-1">{errors.cardCvc}</p>}
                </div>
              </div>
            </div>

            {/* Submit Button & Trust badge */}
            <div className="pt-4 border-t border-border-warm">
              <button
                type="submit"
                className="w-full bg-accent text-white hover:bg-hover-dark font-semibold text-xs uppercase tracking-wider py-4 rounded-button transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Authorize &amp; Complete Order</span>
                <span>&middot;</span>
                <span className="font-mono">${cartTotal}</span>
              </button>
              
              {/* Trust Badges row directly beneath checkout button */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase font-bold tracking-widest text-neutral-muted">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-accent" />
                  <span>Secure Checkout</span>
                </span>
                <span>&middot;</span>
                <span className="flex items-center gap-1.5">
                  <Airplane size={16} className="text-accent" />
                  <span>Free Shipping</span>
                </span>
                <span>&middot;</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={16} className="text-accent" />
                  <span>30-Day Guarantee</span>
                </span>
              </div>
            </div>

          </form>

          {/* Sticky Order Summary Sidebar (5 cols) */}
          <aside className="lg:col-span-5 bg-secondary border border-border-warm p-6 rounded-card sticky top-28 space-y-6">
            <h2 className="font-serif text-lg font-bold uppercase text-neutral-dark pb-2 border-b border-border-warm">
              Order Summary
            </h2>
            
            {/* Products scrolling list */}
            <div className="divide-y divide-border-warm max-h-[280px] overflow-y-auto pr-2 no-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-14 aspect-[3/4] overflow-hidden bg-[#F2ECE4] rounded border border-border-warm flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow text-xs text-left">
                    <h3 className="font-serif font-bold text-neutral-dark line-clamp-1">{item.product.name}</h3>
                    <p className="text-neutral-muted font-light mt-0.5 capitalize">
                      {item.size} &middot; {item.color}
                    </p>
                    <p className="text-neutral-muted/70 font-mono mt-1 font-semibold">Qty {item.quantity}</p>
                  </div>
                  <div className="text-right text-xs font-mono font-bold text-neutral-dark">
                    <span>${item.product.price * item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations lines */}
            <div className="border-t border-border-warm pt-4 space-y-2 text-xs text-neutral-dark">
              <div className="flex justify-between font-light">
                <span className="text-neutral-muted">Subtotal</span>
                <span className="font-mono font-semibold">${cartSubtotal}</span>
              </div>
              
              {isPromoApplied && (
                <div className="flex justify-between text-success">
                  <span className="font-light">Promo Discount ({promoCode})</span>
                  <span className="font-mono font-semibold">-${discount}</span>
                </div>
              )}

              <div className="flex justify-between font-light">
                <span className="text-neutral-muted">Shipping</span>
                <span className="font-mono font-semibold">
                  {shippingEstimate === 0 ? 'FREE' : `$${shippingEstimate}`}
                </span>
              </div>
            </div>

            {/* Final Total */}
            <div className="border-t border-border-warm pt-4 flex justify-between items-baseline">
              <span className="font-serif font-bold text-sm uppercase tracking-wider text-neutral-dark">Total</span>
              <span className="font-mono text-lg font-bold text-accent">${cartTotal}</span>
            </div>
          </aside>

        </div>

      </div>
    </div>
  );
};
