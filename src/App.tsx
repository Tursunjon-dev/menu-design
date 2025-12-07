import { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { CategorySelector } from './components/CategorySelector';
import { MenuCard } from './components/MenuCard';
import { ItemDetailModal } from './components/ItemDetailModal';
import { Cart, CartItemData } from './components/Cart';

export interface MenuItem {
  id: string;
  title: string;
  category: string;
  price: number;
  img: string;
}

// Mock data - simulating local JSON file with some missing/empty values
const MENU_DATA: MenuItem[] = [
  {
    id: '1',
    title: 'Grilled Salmon',
    category: 'Main Courses',
    price: 28.50,
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop'
  },
  {
    id: '2',
    title: 'Caesar Salad',
    category: 'Salads',
    price: 12.00,
    img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop'
  },
  {
    id: '3',
    title: '', // Empty title
    category: 'Main Courses',
    price: 0.0, // Price on request
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop'
  },
  {
    id: '4',
    title: 'Espresso',
    category: 'Drinks',
    price: 3.50,
    img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop'
  },
  {
    id: '5',
    title: 'Ribeye Steak',
    category: 'Main Courses',
    price: 45.00,
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop'
  },
  {
    id: '6',
    title: 'Margherita Pizza',
    category: 'Pizza',
    price: 16.00,
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop'
  },
  {
    id: '7',
    title: 'Greek Salad',
    category: 'Salads',
    price: 11.50,
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop'
  },
  {
    id: '8',
    title: 'Fresh Juice',
    category: 'Drinks',
    price: 5.00,
    img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&h=600&fit=crop'
  },
  {
    id: '9',
    title: '',
    category: 'Pizza',
    price: 18.50,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop'
  },
  {
    id: '10',
    title: 'Tiramisu',
    category: 'Desserts',
    price: 8.00,
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop'
  },
  {
    id: '11',
    title: 'Chocolate Fondant',
    category: 'Desserts',
    price: 0.0,
    img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&h=600&fit=crop'
  },
  {
    id: '12',
    title: 'Caprese Salad',
    category: 'Salads',
    price: 10.00,
    img: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&h=600&fit=crop'
  }
];

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState('12:45');
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    // Simulate loading from local JSON
    setTimeout(() => {
      setMenuItems(MENU_DATA);
    }, 100);

    // Check online status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    setIsOnline(navigator.onLine);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(menuItems.map(item => item.category)))];

  // Filter items by category
  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleSync = () => {
    // Simulate sync action
    const now = new Date();
    setLastSyncTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleIncrementFromMenu = (itemId: string) => {
    const item = menuItems.find(i => i.id === itemId);
    if (item) {
      handleAddToCart(item);
    }
  };

  const handleDecrementFromMenu = (itemId: string) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === itemId);
      if (!existingItem) return prev;
      
      if (existingItem.quantity === 1) {
        return prev.filter(cartItem => cartItem.id !== itemId);
      }
      
      return prev.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      );
    });
  };

  const getItemQuantity = (itemId: string): number => {
    const cartItem = cartItems.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handlePlaceOrder = () => {
    alert('Order placed successfully! Total items: ' + cartItems.reduce((sum, item) => sum + item.quantity, 0));
    setCartItems([]);
    setShowCart(false);
  };

  if (showCart) {
    return (
      <Cart
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onBack={() => setShowCart(false)}
        onPlaceOrder={handlePlaceOrder}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar 
        isOnline={isOnline}
        lastSyncTime={lastSyncTime}
        onSync={handleSync}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setShowCart(true)}
      />

      <div className="px-8 py-6">
        <CategorySelector 
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {menuItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <p className="text-zinc-400 text-center">
              Menu is not available. Please press Sync.
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh]">
            <p className="text-zinc-600">No items in this category</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {filteredItems.map((item) => (
                <MenuCard 
                  key={item.id}
                  item={item}
                  onClick={() => setSelectedItem(item)}
                  quantity={getItemQuantity(item.id)}
                  onAddToCart={() => handleAddToCart(item)}
                  onIncrement={() => handleIncrementFromMenu(item.id)}
                  onDecrement={() => handleDecrementFromMenu(item.id)}
                />
              ))}
            </div>
            
            {filteredItems.length > 0 && filteredItems.length < 4 && (
              <p className="text-zinc-800 text-center mt-12 text-sm">
                No more items in this category
              </p>
            )}
          </>
        )}
      </div>

      {selectedItem && (
        <ItemDetailModal 
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}