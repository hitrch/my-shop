import { Product, ProductFilter, PaginatedResponse } from '@org/models';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
    price: 149.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    inStock: true,
    rating: 4.5,
    reviewCount: 128,
  },
  {
    id: '2',
    name: 'Running Shoes',
    description: 'Lightweight performance running shoes with responsive cushioning.',
    price: 89.99,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    inStock: true,
    rating: 4.3,
    reviewCount: 87,
  },
  {
    id: '3',
    name: 'Coffee Maker',
    description: 'Programmable 12-cup drip coffee maker with built-in grinder.',
    price: 79.99,
    category: 'Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    inStock: true,
    rating: 4.7,
    reviewCount: 214,
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    description: 'Compact TKL mechanical keyboard with RGB backlight and tactile switches.',
    price: 119.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    inStock: false,
    rating: 4.6,
    reviewCount: 56,
  },
  {
    id: '5',
    name: 'Yoga Mat',
    description: 'Non-slip premium yoga mat with alignment lines, 6mm thick.',
    price: 34.99,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1601925228239-55b58a58a9e4?w=400',
    inStock: true,
    rating: 4.4,
    reviewCount: 193,
  },
  {
    id: '6',
    name: 'Stainless Steel Water Bottle',
    description: 'Vacuum insulated 32oz water bottle, keeps drinks cold 24h or hot 12h.',
    price: 24.99,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    inStock: true,
    rating: 4.8,
    reviewCount: 342,
  },
  {
    id: '7',
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness, color temperature, and USB charging port.',
    price: 44.99,
    category: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    inStock: true,
    rating: 4.2,
    reviewCount: 75,
  },
  {
    id: '8',
    name: 'Cast Iron Skillet',
    description: 'Pre-seasoned 12-inch cast iron skillet, oven safe up to 500°F.',
    price: 39.99,
    category: 'Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
    inStock: false,
    rating: 4.9,
    reviewCount: 511,
  },
  {
    id: '9',
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof Bluetooth speaker with 360° sound and 12h battery.',
    price: 59.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    inStock: true,
    rating: 4.1,
    reviewCount: 98,
  },
  {
    id: '10',
    name: 'Scented Candle Set',
    description: 'Set of 4 hand-poured soy wax candles with calming lavender and vanilla scents.',
    price: 29.99,
    category: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    inStock: true,
    rating: 4.6,
    reviewCount: 167,
  },
];

export function getProducts(
  filter?: ProductFilter,
  page = 1,
  pageSize = 6
): Promise<PaginatedResponse<Product>> {
  let items = [...MOCK_PRODUCTS];

  if (filter?.category) {
    items = items.filter((p) => p.category === filter.category);
  }
  if (filter?.searchTerm) {
    const term = filter.searchTerm.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
    );
  }
  if (filter?.minPrice !== undefined) {
    items = items.filter((p) => p.price >= filter.minPrice!);
  }
  if (filter?.maxPrice !== undefined) {
    items = items.filter((p) => p.price <= filter.maxPrice!);
  }
  if (filter?.inStock !== undefined) {
    items = items.filter((p) => p.inStock === filter.inStock);
  }

  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return Promise.resolve({ items: paged, total, page, pageSize, totalPages });
}

export function getProductById(id: string): Promise<Product | null> {
  return Promise.resolve(MOCK_PRODUCTS.find((p) => p.id === id) ?? null);
}

export function getCategories(): Promise<string[]> {
  const cats = Array.from(new Set(MOCK_PRODUCTS.map((p) => p.category))).sort();
  return Promise.resolve(cats);
}

export function getPriceRange(): Promise<{ min: number; max: number }> {
  const prices = MOCK_PRODUCTS.map((p) => p.price);
  return Promise.resolve({ min: Math.min(...prices), max: Math.max(...prices) });
}