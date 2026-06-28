import React, { createContext, useContext, useState, useEffect } from 'react';
import { type Product, products } from '../data/products';

export interface CartItem {
  id: string; // generated as ${productId}-${size}-${color}
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface FilterState {
  categories: string[];
  subcategories: string[];
  priceRange: [number, number];
  sort: 'featured' | 'price-low' | 'price-high' | 'rating';
}

export type PageType = 'home' | 'shop' | 'detail' | 'checkout';

interface ShopContextType {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  selectedProduct: Product;
  setSelectedProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilters: FilterState;
  setActiveFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  isPromoApplied: boolean;
  applyPromo: (code: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  discount: number;
  shippingEstimate: number;
  cartTotal: number;
}

const defaultFilters: FilterState = {
  categories: [],
  subcategories: [],
  priceRange: [0, 3000],
  sort: 'featured',
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<FilterState>(defaultFilters);
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  // Load cart and wishlist from localStorage if available
  useEffect(() => {
    const savedCart = localStorage.getItem('mallico_cart');
    const savedWishlist = localStorage.getItem('mallico_wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('mallico_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('mallico_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage, selectedProduct]);

  const addToCart = (product: Product, size: string, color: string, quantity: number = 1) => {
    const cartItemId = `${product.id}-${size}-${color}`;
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.id === cartItemId);
      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      }
      return [...prevCart, { id: cartItemId, product, size, color, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setIsPromoApplied(false);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      }
      return [...prevWishlist, productId];
    });
  };

  const resetFilters = () => {
    setActiveFilters(defaultFilters);
    setSearchQuery('');
  };

  const applyPromo = (code: string): boolean => {
    if (code.toUpperCase() === 'MALLI30' || code.toUpperCase() === 'WELCOME10') {
      setIsPromoApplied(true);
      setPromoCode(code.toUpperCase());
      return true;
    }
    return false;
  };

  // Derived states
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  let discount = 0;
  if (isPromoApplied) {
    if (promoCode === 'MALLI30') {
      discount = Math.round(cartSubtotal * 0.3);
    } else if (promoCode === 'WELCOME10') {
      discount = Math.round(cartSubtotal * 0.1);
    }
  }

  const shippingEstimate = cartSubtotal > 1500 || cartSubtotal === 0 ? 0 : 150;
  const cartTotal = Math.max(0, cartSubtotal - discount + shippingEstimate);

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        isCartOpen,
        setIsCartOpen,
        selectedProduct,
        setSelectedProduct,
        searchQuery,
        setSearchQuery,
        activeFilters,
        setActiveFilters,
        resetFilters,
        promoCode,
        setPromoCode,
        isPromoApplied,
        applyPromo,
        cartCount,
        cartSubtotal,
        discount,
        shippingEstimate,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
