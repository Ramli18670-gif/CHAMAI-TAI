
import { Category, MenuItem, Temperature, Sweetness } from './types';

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    description: 'A concentrated form of coffee served in small, strong shots.',
    price: 45,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=400&h=400&auto=format&fit=crop',
    available: true,
    options: {
      temperatures: [Temperature.HOT],
      extraShotPrice: 15
    }
  },
  {
    id: '2',
    name: 'Americano',
    description: 'Espresso shots topped with hot water for a smooth flavor.',
    price: 55,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?q=80&w=400&h=400&auto=format&fit=crop',
    available: true,
    options: {
      temperatures: [Temperature.HOT, Temperature.ICED],
      sweetnessLevels: [Sweetness.LESS, Sweetness.NORMAL, Sweetness.EXTRA],
      extraShotPrice: 15
    }
  },
  {
    id: '3',
    name: 'Latte',
    description: 'A coffee drink made with espresso and steamed milk.',
    price: 65,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=400&h=400&auto=format&fit=crop',
    available: true,
    options: {
      temperatures: [Temperature.HOT, Temperature.ICED],
      sweetnessLevels: [Sweetness.LESS, Sweetness.NORMAL, Sweetness.EXTRA],
      extraShotPrice: 15
    }
  },
  {
    id: '4',
    name: 'Caramel Macchiato',
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle.',
    price: 75,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1485808191679-5f6333f37c82?q=80&w=400&h=400&auto=format&fit=crop',
    available: true,
    options: {
      temperatures: [Temperature.HOT, Temperature.ICED],
      sweetnessLevels: [Sweetness.LESS, Sweetness.NORMAL, Sweetness.EXTRA],
      extraShotPrice: 15
    }
  },
  {
    id: '5',
    name: 'Mocha',
    description: 'Espresso combined with bittersweet chocolate sauce and steamed milk.',
    price: 70,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=400&h=400&auto=format&fit=crop',
    available: true,
    options: {
      temperatures: [Temperature.HOT, Temperature.ICED],
      sweetnessLevels: [Sweetness.LESS, Sweetness.NORMAL, Sweetness.EXTRA],
      extraShotPrice: 15
    }
  },
  {
    id: '6',
    name: 'Croissant',
    description: 'Buttery, flaky, and golden-brown pastry.',
    price: 85,
    category: Category.SNACKS,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&h=400&auto=format&fit=crop',
    available: true
  },
  {
    id: '7',
    name: 'Brownie',
    description: 'Dense, fudgy chocolate brownie with walnuts.',
    price: 65,
    category: Category.SNACKS,
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bdf7f1c30?q=80&w=400&h=400&auto=format&fit=crop',
    available: true
  },
  {
    id: '8',
    name: 'Cookies',
    description: 'Classic chocolate chip cookies baked fresh daily.',
    price: 45,
    category: Category.SNACKS,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400&h=400&auto=format&fit=crop',
    available: true
  }
];
