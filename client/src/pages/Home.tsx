import { useState, useEffect, useMemo } from 'react';
import Header from '@/components/Header';
import FoodCard, { FoodItem } from '@/components/FoodCard';
import VideoModal from '@/components/VideoModal';
import Cart, { CartItem } from '@/components/Cart';
import BadgesModal from '@/components/BadgesModal';
import BadgeNotification from '@/components/BadgeNotification';
import FilterChips, { FilterOption } from '@/components/FilterChips';
import { BadgeData } from '@/components/BadgeCard';

import spicyWingsImg from '@assets/generated_images/Spicy_chicken_wings_dish_dbed1b6b.png';
import chocolateCakeImg from '@assets/generated_images/Chocolate_lava_cake_dessert_6e5cd9a3.png';
import caesarSaladImg from '@assets/generated_images/Caesar_salad_with_chicken_0e16fb5b.png';
import burgerImg from '@assets/generated_images/Gourmet_cheeseburger_with_fries_3c59afe1.png';
import pizzaImg from '@assets/generated_images/Fresh_margherita_pizza_05851908.png';
import padThaiImg from '@assets/generated_images/Pad_thai_noodles_dish_60647101.png';
import sushiImg from '@assets/generated_images/Assorted_sushi_platter_3ca50ae9.png';
import tacosImg from '@assets/generated_images/Street-style_tacos_platter_e465040a.png';

const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Spicy Chicken Wings',
    price: 12.99,
    category: 'spicy',
    image: spicyWingsImg,
    videoUrl: 'https://www.youtube.com/embed/BQ5ax8im3Ow'
  },
  {
    id: '2',
    name: 'Chocolate Lava Cake',
    price: 8.99,
    category: 'sweet',
    image: chocolateCakeImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 10.99,
    category: 'healthy',
    image: caesarSaladImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '4',
    name: 'Gourmet Burger',
    price: 15.99,
    category: 'comfort',
    image: burgerImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '5',
    name: 'Margherita Pizza',
    price: 14.99,
    category: 'comfort',
    image: pizzaImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '6',
    name: 'Pad Thai Noodles',
    price: 13.99,
    category: 'spicy',
    image: padThaiImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '7',
    name: 'Sushi Platter',
    price: 22.99,
    category: 'healthy',
    image: sushiImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '8',
    name: 'Street Tacos',
    price: 11.99,
    category: 'spicy',
    image: tacosImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];

const filterOptions: FilterOption[] = [
  { id: 'all', label: 'All', icon: '🍽️' },
  { id: 'spicy', label: 'Spicy', icon: '🌶️' },
  { id: 'sweet', label: 'Sweet', icon: '🍰' },
  { id: 'healthy', label: 'Healthy', icon: '🥗' },
  { id: 'comfort', label: 'Comfort', icon: '🍕' }
];

const initialBadges: BadgeData[] = [
  {
    id: '1',
    name: 'Spicy Lover',
    icon: '🌶️',
    description: 'Ordered 5 spicy dishes',
    unlocked: false,
    requirement: 'Order 5 spicy dishes'
  },
  {
    id: '2',
    name: 'Sweet Tooth',
    icon: '🍰',
    description: 'Tried 3 desserts',
    unlocked: false,
    requirement: 'Try 3 desserts'
  },
  {
    id: '3',
    name: 'Healthy Eater',
    icon: '🥗',
    description: 'Ordered 5 healthy meals',
    unlocked: false,
    requirement: 'Order 5 healthy meals'
  },
  {
    id: '4',
    name: 'Comfort King',
    icon: '🍕',
    description: 'Ordered 5 comfort foods',
    unlocked: false,
    requirement: 'Order 5 comfort foods'
  },
  {
    id: '5',
    name: 'Regular Customer',
    icon: '⭐',
    description: 'Made 10 orders',
    unlocked: false,
    requirement: 'Make 10 orders'
  },
  {
    id: '6',
    name: 'Foodie Explorer',
    icon: '🌍',
    description: 'Tried all categories',
    unlocked: false,
    requirement: 'Try all categories'
  }
];

export default function Home() {
  const [searchValue, setSearchValue] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; item: FoodItem | null }>({
    isOpen: false,
    item: null
  });
  const [badges, setBadges] = useState<BadgeData[]>(initialBadges);
  const [newBadge, setNewBadge] = useState<BadgeData | null>(null);
  const [categoryOrders, setCategoryOrders] = useState<Record<string, number>>({
    spicy: 0,
    sweet: 0,
    healthy: 0,
    comfort: 0
  });
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const filteredItems = useMemo(() => {
    let items = foodItems;

    if (activeFilter !== 'all') {
      items = items.filter(item => item.category === activeFilter);
    }

    if (searchValue.trim()) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.category.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    return items;
  }, [activeFilter, searchValue]);

  const suggestedFilters = useMemo(() => {
    const sortedCategories = Object.entries(categoryOrders)
      .filter(([_, count]) => count > 0)
      .sort(([_, a], [__, b]) => b - a)
      .map(([category]) => category)
      .slice(0, 2);

    return sortedCategories;
  }, [categoryOrders]);

  useEffect(() => {
    if (searchValue.trim() && !searchHistory.includes(searchValue.trim())) {
      setSearchHistory(prev => [...prev, searchValue.trim()].slice(-5));
    }
  }, [searchValue]);

  const checkBadges = (newCategoryOrders: Record<string, number>, totalOrders: number) => {
    const updatedBadges = [...badges];
    let newlyUnlocked: BadgeData | null = null;

    updatedBadges.forEach(badge => {
      if (badge.unlocked) return;

      if (badge.id === '1' && newCategoryOrders.spicy >= 5) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      } else if (badge.id === '2' && newCategoryOrders.sweet >= 3) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      } else if (badge.id === '3' && newCategoryOrders.healthy >= 5) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      } else if (badge.id === '4' && newCategoryOrders.comfort >= 5) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      } else if (badge.id === '5' && totalOrders >= 10) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      } else if (
        badge.id === '6' &&
        newCategoryOrders.spicy > 0 &&
        newCategoryOrders.sweet > 0 &&
        newCategoryOrders.healthy > 0 &&
        newCategoryOrders.comfort > 0
      ) {
        badge.unlocked = true;
        newlyUnlocked = badge;
      }
    });

    setBadges(updatedBadges);

    if (newlyUnlocked) {
      setNewBadge(newlyUnlocked);
    }
  };

  const handleAddToCart = (item: FoodItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1
      }]);
    }

    const newCategoryOrders = {
      ...categoryOrders,
      [item.category]: (categoryOrders[item.category] || 0) + 1
    };
    setCategoryOrders(newCategoryOrders);

    const totalOrders = Object.values(newCategoryOrders).reduce((sum, count) => sum + count, 0);
    checkBadges(newCategoryOrders, totalOrders);

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleViewVideo = (item: FoodItem) => {
    setVideoModal({ isOpen: true, item });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={totalCartItems}
        onCartClick={() => setIsCartOpen(true)}
        onBadgesClick={() => setIsBadgesOpen(true)}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-accent font-bold mb-2">
            Order Delicious Food
          </h2>
          <p className="text-muted-foreground">
            Browse our menu and earn badges as you explore!
          </p>
        </div>

        <div className="mb-8">
          <FilterChips
            filters={filterOptions}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            suggestedFilters={suggestedFilters}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <FoodCard
              key={item.id}
              item={item}
              onViewVideo={handleViewVideo}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              No items found. Try a different search or filter.
            </p>
          </div>
        )}
      </main>

      <VideoModal
        isOpen={videoModal.isOpen}
        onClose={() => setVideoModal({ isOpen: false, item: null })}
        videoUrl={videoModal.item?.videoUrl || ''}
        title={videoModal.item?.name || ''}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <BadgesModal
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
        badges={badges}
      />

      {newBadge && (
        <BadgeNotification
          badgeName={newBadge.name}
          badgeIcon={newBadge.icon}
          onClose={() => setNewBadge(null)}
        />
      )}
    </div>
  );
}
