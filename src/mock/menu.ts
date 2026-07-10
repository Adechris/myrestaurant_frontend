import type { Category, MenuItem } from "@/types";

export const categories: Category[] = [
  { id: "nigerian", name: "Nigerian", emoji: "🍛" },
  { id: "continental", name: "Continental", emoji: "🍝" },
  { id: "fastfood", name: "Fast Food", emoji: "🍔" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
];

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=80`;

export const menu: MenuItem[] = [
  // Nigerian
  {
    id: "n1", name: "Party Jollof Rice", category: "nigerian",
    description: "Smoky party-style jollof simmered in rich pepper stock, served with fried plantain.",
    image: img("photo-1512058564366-18510be2db19"),
    sizes: [{ label: "Regular", price: 3500 }, { label: "Large", price: 4800 }],
    price: 3500, prepTime: 15, spice: 2, rating: 4.9, reviews: 214,
    tags: ["bestseller", "special"], dietary: ["halal"], featured: true,
  },
  {
    id: "n2", name: "Egusi & Pounded Yam", category: "nigerian",
    description: "Melon seed stew with assorted meats, spinach and soft pounded yam.",
    image: img("photo-1567337710282-00832b415979"),
    sizes: [{ label: "Regular", price: 4200 }, { label: "Large", price: 5500 }],
    price: 4200, prepTime: 20, spice: 2, rating: 4.8, reviews: 156,
    tags: ["bestseller"], dietary: ["halal"],
  },
  {
    id: "n3", name: "Suya Platter", category: "nigerian",
    description: "Grilled spicy beef skewers rubbed with yaji spice, onions and tomatoes.",
    image: img("photo-1544025162-d76694265947"),
    sizes: [{ label: "Small", price: 2500 }, { label: "Large", price: 4500 }],
    price: 2500, prepTime: 12, spice: 3, rating: 4.9, reviews: 302,
    tags: ["bestseller", "special"], dietary: ["halal", "gluten-free"], featured: true,
  },
  {
    id: "n4", name: "Peppered Chicken", category: "nigerian",
    description: "Grilled chicken glazed with our signature scotch bonnet pepper sauce.",
    image: img("photo-1598515214211-89d3c73ae83b"),
    sizes: [{ label: "Regular", price: 3800 }],
    price: 3800, prepTime: 18, spice: 3, rating: 4.7, reviews: 128,
    tags: ["new"], dietary: ["halal", "gluten-free"],
  },
  {
    id: "n5", name: "Nigerian Fried Rice", category: "nigerian",
    description: "Coloured fried rice with veggies, liver and shrimp.",
    image: img("photo-1603133872878-684f208fb84b"),
    sizes: [{ label: "Regular", price: 3200 }, { label: "Large", price: 4500 }],
    price: 3200, prepTime: 14, spice: 1, rating: 4.6, reviews: 98,
    tags: [], dietary: ["halal"],
  },
  {
    id: "n6", name: "Pepper Soup", category: "nigerian",
    description: "Aromatic catfish pepper soup with utazi leaves — warming and bold.",
    image: img("photo-1547592180-85f173990554"),
    sizes: [{ label: "Regular", price: 3500 }],
    price: 3500, prepTime: 20, spice: 3, rating: 4.8, reviews: 87,
    tags: [], dietary: ["halal", "gluten-free"],
  },

  // Continental
  {
    id: "c1", name: "Creamy Alfredo Pasta", category: "continental",
    description: "Fettuccine tossed in silky parmesan cream sauce with grilled chicken.",
    image: img("photo-1621996346565-e3dbc646d9a9"),
    sizes: [{ label: "Regular", price: 4500 }, { label: "Large", price: 6200 }],
    price: 4500, prepTime: 15, spice: 0, rating: 4.7, reviews: 142,
    tags: ["bestseller"], dietary: [], featured: true,
  },
  {
    id: "c2", name: "Grilled Ribeye Steak", category: "continental",
    description: "Prime ribeye grilled to perfection, served with garlic butter and greens.",
    image: img("photo-1558030006-450675393462"),
    sizes: [{ label: "Regular", price: 12500 }],
    price: 12500, prepTime: 25, spice: 0, rating: 4.9, reviews: 76,
    tags: ["special"], dietary: ["gluten-free"],
  },
  {
    id: "c3", name: "Caesar Salad", category: "continental",
    description: "Crisp romaine, parmesan shavings, crunchy croutons, house Caesar dressing.",
    image: img("photo-1546793665-c74683f339c1"),
    sizes: [{ label: "Regular", price: 3800 }],
    price: 3800, prepTime: 8, spice: 0, rating: 4.5, reviews: 64,
    tags: [], dietary: ["vegetarian"],
  },
  {
    id: "c4", name: "Club Sandwich", category: "continental",
    description: "Triple-decker with chicken, bacon, egg, lettuce and tomato. Served with fries.",
    image: img("photo-1567234669003-dce7a7a88821"),
    sizes: [{ label: "Regular", price: 4200 }],
    price: 4200, prepTime: 12, spice: 0, rating: 4.6, reviews: 88,
    tags: [], dietary: [],
  },

  // Fast Food
  {
    id: "f1", name: "QuickBite Signature Burger", category: "fastfood",
    description: "Juicy beef patty, cheddar, caramelised onions, house sauce, brioche bun.",
    image: img("photo-1568901346375-23c9450c58cd"),
    sizes: [{ label: "Single", price: 3500 }, { label: "Double", price: 5200 }],
    price: 3500, prepTime: 12, spice: 1, rating: 4.9, reviews: 421,
    tags: ["bestseller", "special"], dietary: [], featured: true,
  },
  {
    id: "f2", name: "Chicken Shawarma", category: "fastfood",
    description: "Grilled chicken, garlic sauce, pickles and fries wrapped in warm pita.",
    image: img("photo-1633321702518-7feccafb94d5"),
    sizes: [{ label: "Regular", price: 2800 }, { label: "Large", price: 3800 }],
    price: 2800, prepTime: 10, spice: 2, rating: 4.8, reviews: 356,
    tags: ["bestseller"], dietary: ["halal"], featured: true,
  },
  {
    id: "f3", name: "BBQ Pizza", category: "fastfood",
    description: "12-inch stone-baked pizza with BBQ chicken, red onion and mozzarella.",
    image: img("photo-1513104890138-7c749659a591"),
    sizes: [{ label: "Medium", price: 6500 }, { label: "Large", price: 9500 }],
    price: 6500, prepTime: 18, spice: 1, rating: 4.7, reviews: 189,
    tags: [], dietary: [],
  },
  {
    id: "f4", name: "Crispy Fried Chicken (4pc)", category: "fastfood",
    description: "Buttermilk-marinated fried chicken with signature seasoning.",
    image: img("photo-1626082927389-6cd097cdc6ec"),
    sizes: [{ label: "4pc", price: 4200 }, { label: "8pc", price: 7800 }],
    price: 4200, prepTime: 15, spice: 2, rating: 4.8, reviews: 234,
    tags: ["bestseller"], dietary: ["halal"],
  },
  {
    id: "f5", name: "Loaded Fries", category: "fastfood",
    description: "Golden fries topped with cheese sauce, bacon bits and jalapeños.",
    image: img("photo-1585109649139-366815a0d713"),
    sizes: [{ label: "Regular", price: 2500 }],
    price: 2500, prepTime: 8, spice: 1, rating: 4.6, reviews: 112,
    tags: ["new"], dietary: ["vegetarian"],
  },
  {
    id: "f6", name: "Chicken Wrap", category: "fastfood",
    description: "Grilled chicken, crunchy veg and chipotle mayo in a soft tortilla.",
    image: img("photo-1626700051175-6818013e1d4f"),
    sizes: [{ label: "Regular", price: 2900 }],
    price: 2900, prepTime: 8, spice: 2, rating: 4.5, reviews: 76,
    tags: [], dietary: ["halal"],
  },

  // Drinks
  {
    id: "d1", name: "Chilled Zobo", category: "drinks",
    description: "Hibiscus infusion with pineapple, ginger and cloves. Served ice-cold.",
    image: img("photo-1600271886742-f049cd451bba"),
    sizes: [{ label: "Cup", price: 800 }, { label: "Bottle", price: 1500 }],
    price: 800, prepTime: 2, spice: 0, rating: 4.8, reviews: 198,
    tags: ["bestseller"], dietary: ["vegetarian", "gluten-free", "dairy-free"], featured: true,
  },
  {
    id: "d2", name: "Chapman Cocktail", category: "drinks",
    description: "Signature Nigerian mocktail: Fanta, Sprite, grenadine, cucumber, lemon.",
    image: img("photo-1544145945-f90425340c7e"),
    sizes: [{ label: "Regular", price: 1500 }],
    price: 1500, prepTime: 3, spice: 0, rating: 4.9, reviews: 245,
    tags: ["bestseller"], dietary: ["vegetarian"],
  },
  {
    id: "d3", name: "Fresh Orange Juice", category: "drinks",
    description: "Freshly squeezed sweet oranges. No sugar added.",
    image: img("photo-1613478223719-2ab802602423"),
    sizes: [{ label: "Cup", price: 1200 }],
    price: 1200, prepTime: 3, spice: 0, rating: 4.7, reviews: 92,
    tags: [], dietary: ["vegetarian", "gluten-free", "dairy-free"],
  },
  {
    id: "d4", name: "Mango Smoothie", category: "drinks",
    description: "Ripe mangoes blended with yoghurt and honey.",
    image: img("photo-1546173159-315724a31696"),
    sizes: [{ label: "Regular", price: 1800 }],
    price: 1800, prepTime: 4, spice: 0, rating: 4.8, reviews: 134,
    tags: ["new"], dietary: ["vegetarian"],
  },
  {
    id: "d5", name: "Vanilla Milkshake", category: "drinks",
    description: "Thick vanilla milkshake topped with whipped cream.",
    image: img("photo-1572490122747-3968b75cc699"),
    sizes: [{ label: "Regular", price: 2200 }],
    price: 2200, prepTime: 4, spice: 0, rating: 4.6, reviews: 78,
    tags: [], dietary: ["vegetarian"],
  },
  {
    id: "d6", name: "Coca-Cola (50cl)", category: "drinks",
    description: "Classic Coca-Cola served chilled.",
    image: img("photo-1554866585-cd94860890b7"),
    sizes: [{ label: "50cl", price: 500 }],
    price: 500, prepTime: 1, spice: 0, rating: 4.5, reviews: 45,
    tags: [], dietary: ["vegetarian"],
  },
];

export const findItem = (id: string) => menu.find((m) => m.id === id);
export const featuredItems = () => menu.filter((m) => m.featured);
