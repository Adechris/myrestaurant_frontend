export type CategoryId = "nigerian" | "continental" | "fastfood" | "drinks";

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
}

export interface Size {
  label: string;
  price: number;
}

export type SpiceLevel = 0 | 1 | 2 | 3;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  image: string;
  sizes: Size[];
  price: number; // base price
  prepTime: number; // minutes
  spice: SpiceLevel;
  rating: number;
  reviews: number;
  tags: ("bestseller" | "new" | "special")[];
  dietary: ("vegetarian" | "halal" | "gluten-free" | "dairy-free")[];
  soldOut?: boolean;
  featured?: boolean;
}

export type OrderType = "delivery" | "dinein" | "pickup";

export interface CartLine {
  id: string; // uuid
  itemId: string;
  name: string;
  image: string;
  size: string;
  unitPrice: number;
  qty: number;
  notes?: string;
}
