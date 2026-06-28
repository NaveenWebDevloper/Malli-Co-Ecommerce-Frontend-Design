export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: 'men' | 'kids';
  subcategory: string;
  images: string[];
  description: string;
  features: string[];
  sizes?: string[];
  colors?: string[];
  inStock: boolean;
  trending?: boolean;
  tag?: string;
}

export const products: Product[] = [
  {
    id: "m1",
    name: "Premium Straight Fit Baggy Jeans",
    price: 1890,
    originalPrice: 2490,
    rating: 4.9,
    reviewsCount: 142,
    category: "men",
    subcategory: "Jeans",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800"
    ],
    description: "Premium straight-fit baggy jeans by Bottom Line. Crafted from Aravind Mills premium 3/1 denim fabric. Provides a relaxed, modern slouchy drape that pairs perfectly with casual wear.",
    features: [
      "Brand: Bottom Line",
      "Fabric: Aravind Mills Premium 3/1 Denim Fabric",
      "Fit: Straight Fit Baggy",
      "Colours: 08 available options",
      "Sizes: 30 : 32 : 34 : 36 : 38"
    ],
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Classic Blue", "Light Wash", "Dark Denim", "Charcoal Black"],
    inStock: true,
    trending: true,
    tag: "Trending"
  },
  {
    id: "m2",
    name: "Arvind Mills Twill Brushed Checked Shirt",
    price: 1490,
    originalPrice: 1990,
    rating: 4.8,
    reviewsCount: 96,
    category: "men",
    subcategory: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800"
    ],
    description: "Premium twill brushed checked shirt by Fire Gun. Tailored from Arvind Mills premium twill brushed cotton checked fabric. Extremely soft, breathable, and designed for comfortable daily wear.",
    features: [
      "Brand: Fire Gun",
      "Fabric: Arvind Mills Premium Twill Brushed Cotton Checks Fabric",
      "Colours: 20 option varieties",
      "Sizes: M : L : XL",
      "Fit: Relaxed modern casual fit"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Red Checked", "Green Checked", "Blue Checked", "Brown Checked"],
    inStock: true,
    trending: true,
    tag: "Trending"
  },
  {
    id: "m3",
    name: "Premium Linen Cargo Trousers",
    price: 1990,
    originalPrice: 2690,
    rating: 4.9,
    reviewsCount: 88,
    category: "men",
    subcategory: "Pants",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800"
    ],
    description: "Relaxed fit cargo pants with utility pockets by Eethman. Crafted from premium Aravind Mills linen-cotton blended fabric. Features side flap utility pockets and an elastic drawstring waist.",
    features: [
      "Brand: Eethman",
      "Fabric: Aravind Mills Premium Linen Cotton Fabric",
      "Fit: Relaxed Fit with Pockets Baggy Pants",
      "Colours: 09 available colors",
      "Sizes: 30 : 32 : 34 : 36 : 38"
    ],
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Olive Green", "Beige", "Camel", "Midnight Black"],
    inStock: true,
    trending: true,
    tag: "Daily Wear"
  },
  {
    id: "m4",
    name: "Chinese Collar Premium Cotton Shirt",
    price: 1290,
    originalPrice: 1690,
    rating: 4.8,
    reviewsCount: 74,
    category: "men",
    subcategory: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800"
    ],
    description: "Premium Chinese collar (mandarin collar) casual shirt by Alien Glow. Tailored from Arvind Mills premium long-staple cotton fabric. Perfect for hot Indian summers.",
    features: [
      "Brand: Alien Glow",
      "Fabric: Arvind Mills Premium Cotton Fabric",
      "Style: Chinese Collar Shirts",
      "Colours: 09 solid choices",
      "Sizes: M : L : XL"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["White", "Olive", "Mustard Yellow", "Navy Blue"],
    inStock: true,
    tag: "Premium"
  },
  {
    id: "m5",
    name: "Brushed Cotton Half Sleeves Checked Shirt",
    price: 1190,
    originalPrice: 1590,
    rating: 4.7,
    reviewsCount: 65,
    category: "men",
    subcategory: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800"
    ],
    description: "Premium brushed cotton short sleeve checks shirt by Fire Gun. Tailored using high-grade Aravind Mills brushed checked fabric. Features an easy chest pocket and flat collars.",
    features: [
      "Brand: Fire Gun (Fiire Gun)",
      "Fabric: Aravind Mills Premium Brushed Cotton Checks Fabric",
      "Colours: 12 checked designs",
      "Sizes: M : L : XL : XXL",
      "Sleeve: Half Sleeves"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Black-White", "Green-Navy", "Blue-Grey"],
    inStock: true
  },
  {
    id: "m6",
    name: "Bottom Line Premium Track Pants",
    price: 1090,
    originalPrice: 1490,
    rating: 4.9,
    reviewsCount: 112,
    category: "men",
    subcategory: "Pants",
    images: [
      "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=800"
    ],
    description: "Men's daily-use athletic track pants by Bottom Line. Features a soft elastic waistband, zip pockets, and high-quality combed cotton loops. Ideal for daily workouts or leisure.",
    features: [
      "Brand: Bottom Line",
      "Fabric: Arvind Mills Combed Cotton Fleece",
      "Pockets: Secure zip side pockets",
      "Fit: Relaxed drawstring track",
      "Sizes: S : M : L : XL"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Grey Melange", "Navy Blue"],
    inStock: true
  },
  {
    id: "m7",
    name: "Bottom Line Casual Chino Shorts",
    price: 890,
    originalPrice: 1190,
    rating: 4.8,
    reviewsCount: 93,
    category: "men",
    subcategory: "Pants",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800"
    ],
    description: "Everyday casual cotton shorts for men by Bottom Line. Cut from Arvind Mills premium twill brushed cotton. Finished with double back button pockets.",
    features: [
      "Brand: Bottom Line",
      "Fabric: Arvind Premium Cotton Twill",
      "Length: Standard knee-length shorts",
      "Sizes: 30 : 32 : 34 : 36 : 38"
    ],
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Khaki Beige", "Navy Blue", "Olive Green"],
    inStock: true
  },
  {
    id: "m8",
    name: "Alien Glow Pima Cotton Basic Tee",
    price: 690,
    originalPrice: 990,
    rating: 4.9,
    reviewsCount: 84,
    category: "men",
    subcategory: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800"
    ],
    description: "Standard daily crewneck tee by Alien Glow. Spun from premium Indian long-staple cotton fibers. Designed to resist color fading and shrinkage over washes.",
    features: [
      "Brand: Alien Glow / Bottom Line",
      "Fabric: 100% Arvind Premium Pima Cotton",
      "Stitch: Double needle hem stitching",
      "Sizes: M : L : XL : XXL"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Off-White", "Jet Black", "Sage Green"],
    inStock: true
  },
  {
    id: "k1",
    name: "Malli & Co. Original Kids Shorts Set",
    price: 790,
    originalPrice: 1190,
    rating: 5.0,
    reviewsCount: 68,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800"
    ],
    description: "A premium floral-print shorts and top play set for children. Highly recommended for daily wear. Made from hypoallergenic organic cotton loops. Proudly designed and tailored in Bachupally.",
    features: [
      "Brand: Malli & Co. Original",
      "Fabric: 100% Organic combed cotton",
      "Sizes: 6-9 months to 36 months mixing size",
      "Style: Floral girls shorts and tees set",
      "Highly recommended quality"
    ],
    sizes: ["6-9M", "12-18M", "18-24M", "36M"],
    colors: ["Pastel Floral Cream", "Sage Botanical", "Coral Bloom"],
    inStock: true,
    trending: true,
    tag: "Best Seller"
  },
  {
    id: "k2",
    name: "Aesthetic Linen Summer Romper",
    price: 890,
    originalPrice: 1290,
    rating: 4.8,
    reviewsCount: 37,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800"
    ],
    description: "A loose summer romper detailed with coconut shell buttons. Light and airy linen cotton blend allows toddlers to crawl and run comfortably.",
    features: [
      "Fabric: 55% Organic Linen, 45% Cotton",
      "Buttons: Natural coconut shell buttons",
      "Closures: Bottom snap buttons for diaper changes",
      "Sizes: 6-12M to 36M"
    ],
    sizes: ["6-12M", "12-18M", "18-24M", "36M"],
    colors: ["Oatmeal", "Terracotta"],
    inStock: true,
    trending: true,
    tag: "Trending"
  },
  {
    id: "k3",
    name: "Everyday Combed Cotton Playset",
    price: 990,
    originalPrice: 1390,
    rating: 4.9,
    reviewsCount: 41,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=800"
    ],
    description: "A cozy daily-use playset featuring knit pullover and shorts. Made from non-toxic natural plant dyes to protect baby's sensitive skin.",
    features: [
      "Fabric: 100% Combed organic cotton knit",
      "Dye: Natural hypoallergenic plant extract dye",
      "Set: Pullover sweatshirt + matching shorts",
      "Sizes: 12-18M to 36M"
    ],
    sizes: ["12-18M", "18-24M", "36M"],
    colors: ["Sage Green", "Dusty Coral"],
    inStock: true
  },
  {
    id: "k4",
    name: "Kids Linen Dungarees Playset",
    price: 850,
    originalPrice: 1190,
    rating: 4.7,
    reviewsCount: 29,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?q=80&w=800"
    ],
    description: "Lightweight linen overalls paired with a soft organic undershirt. Double shoulder snaps allow sizing adjustments as your child grows.",
    features: [
      "Fabric: 60% Linen, 40% Organic cotton",
      "Adjustable strap snaps",
      "Chest pocket detail",
      "Sizes: 6-12M to 36M"
    ],
    sizes: ["6-12M", "12-18M", "18-24M", "36M"],
    colors: ["Beige Sand", "Slate Blue"],
    inStock: true
  },
  {
    id: "k5",
    name: "Organic Terry Hooded Bathrobe",
    price: 590,
    originalPrice: 790,
    rating: 4.9,
    reviewsCount: 18,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800"
    ],
    description: "Highly absorbent kids bathrobe complete with bear ears on the hood. Garment-washed cotton terry stays plush and soft wash after wash.",
    features: [
      "Fabric: 100% GOTS organic cotton terry",
      "Design: Cozy hood with bear ears",
      "Waist tie with dual side belt loops",
      "Sizes: 12-18M to 36M"
    ],
    sizes: ["12-18M", "18-24M", "36M"],
    colors: ["Cream White"],
    inStock: true
  },
  {
    id: "k6",
    name: "Hand-Knitted Beanie & Booties Set",
    price: 490,
    originalPrice: 690,
    rating: 4.8,
    reviewsCount: 22,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1543332164-6e82f355badc?q=80&w=800"
    ],
    description: "Handcrafted winter warming beanie cap and boot socks. Knitted from breathable, non-prickly cotton wool threads.",
    features: [
      "Fabric: 70% Organic Cotton, 30% Fine Wool",
      "Fit: Stretchy hand-knit ribbed cuff",
      "Booties drawcord ties",
      "Sizes: 0-6M to 12-18M"
    ],
    sizes: ["0-6M", "6-12M", "12-18M"],
    colors: ["Woodland Rose", "Ocean Mist"],
    inStock: true
  },
  {
    id: "k7",
    name: "Kids Daily Wear Summer Shorts Set",
    price: 690,
    originalPrice: 990,
    rating: 4.8,
    reviewsCount: 31,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800"
    ],
    description: "A comfortable organic cotton knit set. Designed for toddler play, featuring short sleeves and matching elasticated pull-on shorts.",
    features: [
      "Fabric: 100% Combed ring-spun cotton",
      "Snaps: Shoulder snaps for easy overhead fits",
      "Pants: Elastic waistband with mock drawcord",
      "Sizes: 12-18M to 36M"
    ],
    sizes: ["12-18M", "18-24M", "36M"],
    colors: ["Steel Blue", "Mustard Yellow"],
    inStock: true,
    trending: true
  },
  {
    id: "k8",
    name: "Toddler Everyday Canvas Sneakers",
    price: 990,
    originalPrice: 1290,
    rating: 4.9,
    reviewsCount: 47,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=800"
    ],
    description: "Durable canvas sneakers fitted with easy hook-and-loop velcro straps. Features an anti-skid rubber sole, perfect for active Indian playscapes.",
    features: [
      "Upper: Combed double-layer canvas",
      "Sole: Flexible vulcanized natural rubber",
      "Closure: Double velcro straps",
      "Sizes: 5C to 10C"
    ],
    sizes: ["5C", "6C", "7C", "8C", "9C", "10C"],
    colors: ["Off-White Canvas", "Rust Red"],
    inStock: true
  }
];
