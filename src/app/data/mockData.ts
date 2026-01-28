export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  description: string;
  notes: string[];
  category: string;
  inStock: boolean;
  rating?: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Midnight Rose",
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    image: "https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2OTE1MTE5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "A luxurious blend of deep rose with hints of amber and musk",
    notes: ["Floral", "Woody", "Amber"],
    category: "Floral & Fruity",
    inStock: true,
    rating: 4.8
  },
  {
    id: "2",
    name: "Ocean Breeze",
    price: 2999,
    image: "https://images.unsplash.com/photo-1759794108525-94ff060da692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZnJhZ3JhbmNlJTIwc3BsYXNofGVufDF8fHx8MTc2OTE1OTA1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Fresh aquatic notes with a touch of citrus and sea salt",
    notes: ["Citrus", "Fresh", "Aquatic"],
    category: "Fresh & Citrus",
    inStock: true,
    rating: 4.6
  },
  {
    id: "3",
    name: "Velvet Oud",
    price: 5999,
    originalPrice: 7999,
    discount: 25,
    image: "https://images.unsplash.com/photo-1704961212944-524f56df23fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZXxlbnwxfHx8fDE3NjkwNzg5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Rich oud wood with sandalwood and vanilla undertones",
    notes: ["Woody", "Oud", "Vanilla"],
    category: "Oriental & Woody",
    inStock: true,
    rating: 4.9
  },
  {
    id: "4",
    name: "Jasmine Dreams",
    price: 3299,
    image: "https://images.unsplash.com/photo-1712355848846-c2cdc5498d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBwZXJmdW1lfGVufDF8fHx8MTc2OTA5NjkzOXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Delicate jasmine flowers with white tea and bergamot",
    notes: ["Floral", "Citrus", "Tea"],
    category: "Floral & Fruity",
    inStock: true,
    rating: 4.7
  },
  {
    id: "5",
    name: "Amber Sunset",
    price: 4299,
    originalPrice: 5499,
    discount: 22,
    image: "https://images.unsplash.com/photo-1763631403216-8d193008481e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcm9tYXRpYyUyMHBlcmZ1bWUlMjBib3R0bGV8ZW58MXx8fHwxNzY5MTU5MDU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Warm amber with spicy cardamom and tonka bean",
    notes: ["Amber", "Spicy", "Sweet"],
    category: "Oriental & Woody",
    inStock: true,
    rating: 4.8
  },
  {
    id: "6",
    name: "Citrus Garden",
    price: 2799,
    image: "https://images.unsplash.com/photo-1618828729232-347c3160c820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwaW5ncmVkaWVudHN8ZW58MXx8fHwxNzY5MTU5MDU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Bright lemon and orange with basil and mint",
    notes: ["Citrus", "Herbal", "Fresh"],
    category: "Fresh & Citrus",
    inStock: true,
    rating: 4.5
  }
];

export interface Order {
  id: string;
  date: string;
  items: { product: Product; quantity: number }[];
  total: number;
  status: "Pending" | "Shipped" | "Delivered";
}

export const mockOrders: Order[] = [
  {
    id: "ORD001",
    date: "2026-01-20",
    items: [
      { product: products[0], quantity: 1 },
      { product: products[2], quantity: 1 }
    ],
    total: 9498,
    status: "Delivered"
  },
  {
    id: "ORD002",
    date: "2026-01-18",
    items: [
      { product: products[1], quantity: 2 }
    ],
    total: 5998,
    status: "Shipped"
  }
];

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export const mockUser: User = {
  name: "Priya Sharma",
  email: "priya.sharma@example.com"
};

export const categories = [
  {
    id: "1",
    name: "Floral & Fruity",
    icon: "🌸",
    description: "Delicate and fresh scents"
  },
  {
    id: "2",
    name: "Oriental & Woody",
    icon: "🌳",
    description: "Rich and warm fragrances"
  },
  {
    id: "3",
    name: "Fresh & Citrus",
    icon: "🍋",
    description: "Light and energizing notes"
  }
];
