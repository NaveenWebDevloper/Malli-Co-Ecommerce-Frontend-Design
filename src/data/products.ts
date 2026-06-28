export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: 'women' | 'men' | 'kids' | 'accessories' | 'skincare';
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

const allProducts: Product[] = [
  {
    id: "w1",
    name: "Sienna Linen Wrap Dress",
    price: 340,
    originalPrice: 425,
    rating: 4.9,
    reviewsCount: 38,
    category: "women",
    subcategory: "Dresses",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800"
    ],
    description: "Crafted from 100% Belgian flax linen, this wrap dress embodies effortless summer elegance. The dress features a deep V-neckline, self-tie waist, and a fluid, sweeping silhouette that shifts beautifully as you move. Garment-washed for exquisite softness and a lived-in texture.",
    features: [
      "100% Belgian flax linen",
      "Adjustable wrap waist tie closure",
      "Concealed side-seam pockets",
      "Breathable, lightweight construction",
      "Ethically milled and tailored in Portugal"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Terracotta", "Oatmeal", "Charcoal"],
    inStock: true,
    trending: true,
    tag: "Trending"
  },
  {
    id: "w2",
    name: "Classic Saree in Crimson Silk",
    price: 580,
    rating: 5.0,
    reviewsCount: 19,
    category: "women",
    subcategory: "Saree",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800"
    ],
    description: "A breathtaking tribute to heritage craft, woven entirely from pure mulberry silk. Featuring intricate zari borders in burnished gold threads, this saree draped like liquid gold. A timeless heirloom designed to transition through generations with grace.",
    features: [
      "100% Pure mulberry silk",
      "Hand-woven zari borders in metallic gold",
      "Includes matching unstitched blouse fabric",
      "Dry clean only",
      "Woven by master artisans in Varanasi"
    ],
    sizes: ["One Size"],
    colors: ["Crimson Red", "Royal Blue"],
    inStock: true,
    trending: true,
    tag: "Exclusive"
  },
  {
    id: "w3",
    name: "Classic Double-Breasted Wool Trench",
    price: 495,
    originalPrice: 650,
    rating: 4.8,
    reviewsCount: 42,
    category: "women",
    subcategory: "Jackets",
    images: [
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=800",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"
    ],
    description: "A sharp, double-breasted trench coat tailored in a premium virgin wool blend. Structurally designed with crisp shoulder epaulets, double gun flaps, and a removable self-belt to cinch the waist. A luxurious shield against cold autumn breezes.",
    features: [
      "75% Virgin Wool, 25% Polyamide",
      "Double-breasted button front closures",
      "Removable belt with leather-covered buckle",
      "Full interior lining in signature jacquard",
      "Storm shield flap at upper back"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Camel", "Warm Beige", "Midnight Black"],
    inStock: true,
    tag: "Sale"
  },
  {
    id: "w4",
    name: "Boyfriend Denim Jacket",
    price: 180,
    rating: 4.7,
    reviewsCount: 65,
    category: "women",
    subcategory: "Denim",
    images: [
      "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?q=80&w=800"
    ],
    description: "An oversized, drop-shoulder denim jacket built from rigid organic cotton denim. Features subtle abrasion details along the collar and cuffs, vintage metal shanks, and deep side welt pockets. Perfectly oversized for layering over chunky knits.",
    features: [
      "100% Organic cotton rigid denim",
      "Oversized boyfriend fit with dropped shoulders",
      "Branded copper-tone shank buttons",
      "Dual chest button pockets and side welt pockets",
      "Made using water-saving wash techniques"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Vintage Wash", "Light Indigo"],
    inStock: true
  },
  {
    id: "m1",
    name: "Wool Tailored Blazer",
    price: 520,
    rating: 4.9,
    reviewsCount: 24,
    category: "men",
    subcategory: "Suits",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800"
    ],
    description: "A slim-fitting, single-breasted blazer constructed from luxurious Italian wool-silk blend. Structured soft shoulders provide a modern, relaxed tailored drape suitable for both creative settings and formal boards. Fully lined for seamless layering.",
    features: [
      "85% Merino Wool, 15% Mulberry Silk",
      "Slim, unstructured modern silhouette",
      "Notch lapels and double rear vent",
      "Genuine horn buttons",
      "Fabric woven by Vitale Barberis Canonico in Italy"
    ],
    sizes: ["38R", "40R", "42R", "44R"],
    colors: ["Burgundy", "Forest Green", "Classic Navy"],
    inStock: true,
    trending: true,
    tag: "Trending"
  },
  {
    id: "m2",
    name: "Classic Cashmere Knit Sweater",
    price: 280,
    originalPrice: 350,
    rating: 5.0,
    reviewsCount: 31,
    category: "men",
    subcategory: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800",
      "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800"
    ],
    description: "Spun from exceptionally soft Grade-A cashmere sourced from Inner Mongolia, this mid-weight crewneck sweater represents the pinnacle of knitwear. It offers outstanding insulation and supreme comfort. Features ribbed crew collar, cuffs, and hem.",
    features: [
      "100% Grade-A cashmere",
      "12-gauge knit for excellent weight and warmth",
      "Ribbed neck, cuffs, and hem detailing",
      "Highly pill-resistant fibers",
      "Hand wash cold, dry flat"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Heather Gray", "Off-White", "Camel"],
    inStock: true,
    tag: "Sale"
  },
  {
    id: "m3",
    name: "Patina Leather Moto Jacket",
    price: 680,
    rating: 4.8,
    reviewsCount: 15,
    category: "men",
    subcategory: "Jackets",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800"
    ],
    description: "A rugged, classic moto jacket made from full-grain calfskin leather that develops a beautiful individual patina over time. Outfitted with heavy-duty YKK zippers, snap-down collar lapels, and a warm, quilted flannel lining.",
    features: [
      "100% Full-grain calfskin leather",
      "Premium YKK asymmetrical zip closure",
      "Quilted brushed-flannel lining",
      "Interior concealed carry pocket",
      "Articulated shoulders for full range of motion"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Patina Brown", "Vintage Black"],
    inStock: true
  },
  {
    id: "m4",
    name: "Japanese Selvedge Denim Jacket",
    price: 240,
    rating: 4.9,
    reviewsCount: 57,
    category: "men",
    subcategory: "Denim",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800"
    ],
    description: "Crafted from 14.5oz raw Japanese selvedge denim woven on traditional toyoda shuttle looms. Features a beautiful indigo shade, classic button-front detailing, and signature red selvedge ID visible inside the front placket.",
    features: [
      "14.5oz raw Japanese indigo selvedge denim",
      "Toyoda shuttle loom woven",
      "Red-line selvedge interior detail",
      "Reinforced rivet buttons",
      "Stiff build that breaks in uniquely to your body"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Indigo Raw"],
    inStock: true,
    tag: "New"
  },
  {
    id: "k1",
    name: "Merino Wool Kids Knit Set",
    price: 140,
    rating: 4.9,
    reviewsCount: 18,
    category: "kids",
    subcategory: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=800"
    ],
    description: "An ultra-cozy, hypoallergenic knit sweater and pants set made for active toddlers. Knit from ultra-fine Merino wool that naturally regulates temperature, keeping your little ones snug and sweat-free all day.",
    features: [
      "100% Extra-fine Merino wool",
      "Hypoallergenic and soft on skin",
      "Set includes crewneck sweater and pull-on pants",
      "Elastic waistband with drawcord adjustments",
      "OEKO-TEX Certified safe from toxic substances"
    ],
    sizes: ["2T", "3T", "4T", "5T"],
    colors: ["Dusty Pink", "Sage Green", "Oatmeal"],
    inStock: true,
    trending: true,
    tag: "Best Seller"
  },
  {
    id: "k2",
    name: "Linen Kids Overalls",
    price: 75,
    rating: 4.6,
    reviewsCount: 22,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?q=80&w=800"
    ],
    description: "Adorable, breathable linen dungarees designed for playtime. Features adjustable shoulder straps with coconut shell buttons, side button closures, and roomy patch pockets for storing tiny treasures.",
    features: [
      "55% Linen, 45% Organic Cotton blend",
      "Natural coconut shell buttons",
      "Adjustable straps to accommodate growth spurs",
      "Unisex fit with roomy legs",
      "Machine washable, tumble dry low"
    ],
    sizes: ["12-18M", "18-24M", "2T", "3T"],
    colors: ["Beige", "Slate Blue"],
    inStock: true
  },
  {
    id: "k3",
    name: "Organic Cotton Vintage Sundress",
    price: 85,
    originalPrice: 110,
    rating: 4.8,
    reviewsCount: 14,
    category: "kids",
    subcategory: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800"
    ],
    description: "A sweet vintage-inspired sundress styled with ruffled shoulder straps, delicate smocking across the chest, and an airy tiered skirt. Light and breathable cotton keeps kids cool on warm garden days.",
    features: [
      "100% GOTS Certified organic cotton voile",
      "Hand-smocked stretch chest bodice",
      "Ruffle detailing on crossover shoulder straps",
      "Inner lining for total coverage",
      "Subtle botanical print pattern"
    ],
    sizes: ["3T", "4T", "6Y", "8Y"],
    colors: ["Floral Cream", "Sunny Yellow"],
    inStock: true,
    tag: "Sale"
  },
  {
    id: "k4",
    name: "Kids Shearling Collar Jacket",
    price: 115,
    rating: 4.7,
    reviewsCount: 29,
    category: "kids",
    subcategory: "Jackets",
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800"
    ],
    description: "A durable denim jacket lined with plush faux-shearling around the collar and body. Features easy-snap button closures designed for small hands to close independently.",
    features: [
      "100% Cotton denim shell",
      "Soft faux-shearling lining for warmth",
      "Easy-press snap button closures",
      "Buttoned flap chest pockets",
      "Ribbed storm cuffs hidden inside sleeves"
    ],
    sizes: ["4T", "6Y", "8Y", "10Y"],
    colors: ["Classic Blue Denim"],
    inStock: true
  },
  {
    id: "a1",
    name: "Tuscan Leather Tote Bag",
    price: 360,
    rating: 5.0,
    reviewsCount: 45,
    category: "accessories",
    subcategory: "Bags",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800"
    ],
    description: "Meticulously crafted from full-grain Tuscan vegetable-tanned leather, this spacious tote bag fits a 15\" laptop alongside daily essentials. Develops a highly sought-after honeyed glaze over time.",
    features: [
      "100% Tuscan vegetable-tanned leather",
      "Interior zip pocket and key clip",
      "Sturdy 10\" shoulder drop leather straps",
      "Hand-burnished, raw-cut edges",
      "Handmade in Florence, Italy"
    ],
    sizes: ["One Size"],
    colors: ["Tuscan Tan", "Chestnut Brown", "Ink Black"],
    inStock: true,
    trending: true,
    tag: "Artisan"
  },
  {
    id: "a2",
    name: "Suede Cardholder Wallet",
    price: 85,
    originalPrice: 110,
    rating: 4.5,
    reviewsCount: 68,
    category: "accessories",
    subcategory: "Wallets",
    images: [
      "https://images.unsplash.com/photo-1627124765135-56c2d829990a?q=80&w=800"
    ],
    description: "A slim suede cardholder designed to slide comfortably into front pockets. Features 4 card slots, a central cash pocket, and a beautiful tactile suede exterior with hand-stitched detailing.",
    features: [
      "Genuine split suede calf leather",
      "4 external card slots and 1 central pocket",
      "RFID blocking protection lining",
      "Waxed thread hand-stitching",
      "Dimensions: 4.1\" W x 3.0\" H"
    ],
    sizes: ["One Size"],
    colors: ["Terracotta", "Forest Green", "Navy Suede"],
    inStock: true,
    tag: "Sale"
  },
  {
    id: "a3",
    name: "Editorial Silk Print Scarf",
    price: 120,
    rating: 4.8,
    reviewsCount: 16,
    category: "accessories",
    subcategory: "Scarves",
    images: [
      "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=800"
    ],
    description: "A square silk scarf detailed with abstract, hand-painted watercolor patterns. Woven from lightweight silk twill that adds a luxurious, flowing accent to any outfit, whether tied in hair, around the neck, or to a bag strap.",
    features: [
      "100% Silk twill fabric",
      "Hand-rolled clean finished edges",
      "Vibrant fade-resistant organic inks",
      "Dimensions: 35\" x 35\" square",
      "Made in France"
    ],
    sizes: ["One Size"],
    colors: ["Watercolor Multi"],
    inStock: true
  },
  {
    id: "a4",
    name: "Canvas Utility Duffle Bag",
    price: 195,
    rating: 4.9,
    reviewsCount: 34,
    category: "accessories",
    subcategory: "Bags",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800"
    ],
    description: "A heavy-duty 18oz water-resistant cotton canvas duffle bag designed for weekend escapes. Finished with brass hardware, double-stitched leather handle wrap, and an adjustable shoulder strap.",
    features: [
      "18oz Water-resistant waxed canvas",
      "Genuine leather accents and strap handles",
      "Solid brass hardware and dual zipper pulls",
      "Separate shoe compartment with vent holes",
      "Meets airline carry-on size regulations"
    ],
    sizes: ["One Size"],
    colors: ["Olive Green", "Charcoal Gray"],
    inStock: true,
    tag: "Travel"
  },
  {
    id: "s1",
    name: "Bakuchiol Renewal Serum",
    price: 95,
    rating: 4.9,
    reviewsCount: 78,
    category: "skincare",
    subcategory: "Serums",
    images: [
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=800"
    ],
    description: "A clean, plant-based retinol alternative facial serum. Harnessing 2% Bakuchiol extract to smooth fine lines, fade dark spots, and boost cellular renewal without causing dry patches or redness. Suitable for sensitive skin types.",
    features: [
      "2% Pure Bakuchiol plant extract",
      "Fortified with hydrating Squalane and Rosehip oil",
      "100% vegan, cruelty-free, and fragrance-free",
      "Eco-friendly amber glass dropper bottle",
      "Formulated for all skin types including sensitive"
    ],
    sizes: ["30ml"],
    inStock: true,
    trending: true,
    tag: "Best Seller"
  },
  {
    id: "s2",
    name: "Nourishing Botanical Lip Care Balm",
    price: 28,
    rating: 4.7,
    reviewsCount: 112,
    category: "skincare",
    subcategory: "Lip Care",
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800"
    ],
    description: "An intensive moisturizing lip balm enriched with organic shea butter, sea buckthorn berry oil, and sweet almond extracts. Provides a protective cushion against dehydration while restoring a soft, natural sheen.",
    features: [
      "Organic Shea Butter and Beeswax base",
      "Infused with Sea Buckthorn and Chamomile extracts",
      "Protects lips from chapping and environmental stressors",
      "Subtle sweet vanilla and orange essential oil flavor",
      "Made in small batches in Oregon"
    ],
    sizes: ["15ml"],
    inStock: true
  },
  {
    id: "s3",
    name: "Damask Rose Water Face Mist",
    price: 45,
    originalPrice: 60,
    rating: 4.8,
    reviewsCount: 89,
    category: "skincare",
    subcategory: "Mists",
    images: [
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800"
    ],
    description: "A refreshing, double-distilled face mist made from hand-harvested Damask rose petals. Calms redness, balances oil production, and adds an immediate dewy glow to skin.",
    features: [
      "100% Pure hydro-distilled Damask Rose water",
      "Naturally hydrating, soothing, and anti-inflammatory",
      "Alcohol-free and preservative-free formulation",
      "Ultra-fine mist dispenser pump",
      "Use as toner, makeup setting spray, or mid-day refresher"
    ],
    sizes: ["100ml"],
    inStock: true,
    tag: "Sale"
  },
  {
    id: "s4",
    name: "Squalane Nourishing Facial Oil",
    price: 85,
    rating: 5.0,
    reviewsCount: 37,
    category: "skincare",
    subcategory: "Face Oils",
    images: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=800"
    ],
    description: "A lightweight, fast-absorbing facial oil that provides deep hydration and lock-in moisture. 100% plant-derived squalane acts as a natural sebum-balancer, preventing moisture loss and plumping the skin.",
    features: [
      "100% Plant-derived pure Squalane",
      "Non-comedogenic (won't clog pores)",
      "Helps repair the skin's moisture barrier",
      "Absorbs immediately without greasy residue",
      "Fragrance-free, paraben-free, and sulfate-free"
    ],
    sizes: ["50ml"],
    inStock: true
  }
];

export const products: Product[] = allProducts.filter(
  (p) => p.category !== 'men' && p.category !== 'skincare' && p.category !== 'accessories'
);
