import { MenuItem, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'warm-bowls',
    name: 'Warm Bowls',
    description: 'Cozy soups and hearty noodles',
    icon: '🍜'
  },
  {
    id: 'shareable-platters',
    name: 'Shareable Platters',
    description: 'Perfect for family gatherings',
    icon: '🍽️'
  },
  {
    id: 'comfort-drinks',
    name: 'Comfort Drinks',
    description: 'Warm and refreshing beverages',
    icon: '☕'
  },
  {
    id: 'desserts',
    name: 'Desserts & Treats',
    description: 'Sweet holiday delights',
    icon: '🍪'
  }
];

export const menuItems: MenuItem[] = [
  // Warm Bowls
  {
    id: 'santas-spicy-ramen',
    name: "Santa's Spicy Ramen",
    description: 'Rich pork broth with tender chashu, soft-boiled egg, and a kick of chili oil. Topped with scallions and nori. A warming bowl perfect for cold winter nights.',
    price: 16.99,
    category: 'warm-bowls',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    tags: ['Spicy', 'Popular', 'Christmas Special'],
    isChristmasSpecial: true,
    isAvailable: true,
    sizes: [
      { name: 'Regular', priceModifier: 0 },
      { name: 'Large', priceModifier: 3 }
    ],
    spiceLevels: ['Mild', 'Medium', 'Spicy', 'Extra Spicy']
  },
  {
    id: 'winter-miso-soup',
    name: 'Winter Miso Soup',
    description: 'Traditional white miso soup with tofu, wakame seaweed, and seasonal winter vegetables. Garnished with green onions.',
    price: 8.99,
    category: 'warm-bowls',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    tags: ['Vegetarian', 'Light'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'beef-pho',
    name: 'Christmas Beef Pho',
    description: 'Aromatic beef broth simmered for 12 hours with star anise and cinnamon. Served with rice noodles, tender beef slices, and fresh herbs.',
    price: 15.99,
    category: 'warm-bowls',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
    tags: ['Popular', 'Warming'],
    isChristmasSpecial: true,
    isAvailable: true,
    sizes: [
      { name: 'Regular', priceModifier: 0 },
      { name: 'Large', priceModifier: 4 }
    ]
  },
  {
    id: 'tom-yum',
    name: 'Festive Tom Yum',
    description: 'Spicy and sour Thai soup with shrimp, mushrooms, lemongrass, and galangal. A warming bowl with a festive kick.',
    price: 14.99,
    category: 'warm-bowls',
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&h=300&fit=crop',
    tags: ['Spicy', 'Seafood'],
    isChristmasSpecial: false,
    isAvailable: true,
    spiceLevels: ['Mild', 'Medium', 'Spicy']
  },
  // Shareable Platters
  {
    id: 'christmas-dumpling-platter',
    name: 'Christmas Dumpling Platter',
    description: 'Assortment of 12 handmade dumplings: pork, chicken, and vegetable. Served with our signature dipping sauce and crispy garnishes.',
    price: 18.99,
    category: 'shareable-platters',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop',
    tags: ['Shareable', 'Christmas Special'],
    isChristmasSpecial: true,
    isAvailable: true
  },
  {
    id: 'korean-bbq-plate',
    name: 'Holiday BBQ Feast',
    description: 'Marinated bulgogi beef and spicy pork belly with lettuce wraps, kimchi, and all the fixings. Perfect for sharing with loved ones.',
    price: 32.99,
    category: 'shareable-platters',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    tags: ['Popular', 'Shareable'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'spring-roll-basket',
    name: 'Golden Spring Roll Basket',
    description: 'Crispy vegetable spring rolls served with sweet chili and peanut sauce. A crowd-pleasing appetizer.',
    price: 12.99,
    category: 'shareable-platters',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    tags: ['Vegetarian', 'Crispy'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'sushi-platter',
    name: 'Winter Sushi Platter',
    description: 'Chef\'s selection of 16 pieces including salmon, tuna, and seasonal fish. Beautifully presented with wasabi and pickled ginger.',
    price: 38.99,
    category: 'shareable-platters',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    tags: ['Seafood', 'Premium'],
    isChristmasSpecial: true,
    isAvailable: true
  },
  // Comfort Drinks
  {
    id: 'gingerbread-milk-tea',
    name: 'Gingerbread Milk Tea',
    description: 'Creamy milk tea infused with gingerbread spices and topped with whipped cream. A holiday treat in a cup!',
    price: 6.99,
    category: 'comfort-drinks',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400&h=300&fit=crop',
    tags: ['Sweet', 'Christmas Special'],
    isChristmasSpecial: true,
    isAvailable: true
  },
  {
    id: 'matcha-latte',
    name: 'Snowy Matcha Latte',
    description: 'Premium ceremonial grade matcha with steamed oat milk. Dusted with matcha powder like fresh snow.',
    price: 5.99,
    category: 'comfort-drinks',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop',
    tags: ['Vegetarian', 'Healthy'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'hot-yuzu-tea',
    name: 'Hot Yuzu Citrus Tea',
    description: 'Warming yuzu citrus tea with honey. Packed with vitamin C to keep you healthy through the holidays.',
    price: 4.99,
    category: 'comfort-drinks',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
    tags: ['Healthy', 'Warming'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'thai-iced-tea',
    name: 'Thai Iced Tea',
    description: 'Classic Thai tea with condensed milk over ice. Sweet, creamy, and refreshing.',
    price: 5.49,
    category: 'comfort-drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop',
    tags: ['Sweet', 'Cold'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  // Desserts
  {
    id: 'mochi-ice-cream',
    name: 'Holiday Mochi Set',
    description: 'Six pieces of mochi ice cream in festive flavors: green tea, strawberry, mango, and chocolate. Perfect little bites of joy.',
    price: 9.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    tags: ['Sweet', 'Popular'],
    isChristmasSpecial: true,
    isAvailable: true
  },
  {
    id: 'black-sesame-pudding',
    name: 'Black Sesame Pudding',
    description: 'Silky smooth black sesame pudding with a subtle nutty flavor. Topped with toasted sesame seeds.',
    price: 6.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop',
    tags: ['Vegetarian', 'Unique'],
    isChristmasSpecial: false,
    isAvailable: true
  },
  {
    id: 'taiyaki',
    name: 'Christmas Taiyaki',
    description: 'Fish-shaped pastry filled with sweet red bean paste and custard. Served warm and crispy.',
    price: 5.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?w=400&h=300&fit=crop',
    tags: ['Sweet', 'Christmas Special'],
    isChristmasSpecial: true,
    isAvailable: true
  },
  {
    id: 'mango-sticky-rice',
    name: 'Mango Sticky Rice',
    description: 'Sweet coconut sticky rice topped with fresh mango slices and drizzled with coconut cream.',
    price: 8.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1621293954908-907159247fc8?w=400&h=300&fit=crop',
    tags: ['Sweet', 'Popular'],
    isChristmasSpecial: false,
    isAvailable: true
  }
];

export const getMenuByCategory = (categoryId: string): MenuItem[] => {
  return menuItems.filter(item => item.category === categoryId && item.isAvailable);
};

export const getChristmasSpecials = (): MenuItem[] => {
  return menuItems.filter(item => item.isChristmasSpecial && item.isAvailable);
};

export const getDishById = (id: string): MenuItem | undefined => {
  return menuItems.find(item => item.id === id);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(cat => cat.id === id);
};

