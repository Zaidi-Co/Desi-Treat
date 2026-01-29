import { useState } from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  emoji: string;
  spicy?: boolean;
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  {
    name: 'Tandoori Chicken',
    description: 'Succulent chicken marinated in yogurt and spices, fire-roasted to perfection',
    price: '$16.99',
    category: 'Tandoori',
    emoji: '🍗',
    popular: true,
    spicy: true,
  },
  {
    name: 'Paneer Tikka',
    description: 'Cottage cheese cubes marinated and grilled with bell peppers and onions',
    price: '$14.99',
    category: 'Tandoori',
    emoji: '🧀',
    popular: true,
  },
  {
    name: 'Seekh Kebab',
    description: 'Minced lamb skewers infused with aromatic spices and herbs',
    price: '$17.99',
    category: 'Tandoori',
    emoji: '🍖',
    spicy: true,
  },
  {
    name: 'Malai Tikka',
    description: 'Creamy chicken pieces marinated in cheese and cashew paste',
    price: '$15.99',
    category: 'Tandoori',
    emoji: '🥩',
  },
  {
    name: 'Butter Naan',
    description: 'Soft, fluffy bread brushed with melted butter, fresh from the tandoor',
    price: '$3.99',
    category: 'Breads',
    emoji: '🫓',
    popular: true,
  },
  {
    name: 'Garlic Naan',
    description: 'Traditional naan topped with fresh garlic and cilantro',
    price: '$4.49',
    category: 'Breads',
    emoji: '🥖',
  },
  {
    name: 'Cheese Naan',
    description: 'Naan stuffed with melted cheese, a family favorite',
    price: '$5.49',
    category: 'Breads',
    emoji: '🧈',
  },
  {
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice layered with tender chicken and saffron',
    price: '$18.99',
    category: 'Rice',
    emoji: '🍚',
    popular: true,
    spicy: true,
  },
  {
    name: 'Lamb Biryani',
    description: 'Fragrant rice with succulent lamb pieces and exotic spices',
    price: '$21.99',
    category: 'Rice',
    emoji: '🍛',
    spicy: true,
  },
  {
    name: 'Vegetable Biryani',
    description: 'Mixed vegetables and rice cooked with aromatic spices',
    price: '$14.99',
    category: 'Rice',
    emoji: '🥘',
  },
  {
    name: 'Butter Chicken',
    description: 'Tender chicken in a rich, creamy tomato-based sauce',
    price: '$17.99',
    category: 'Curries',
    emoji: '🍲',
    popular: true,
  },
  {
    name: 'Lamb Rogan Josh',
    description: 'Slow-cooked lamb in aromatic curry sauce',
    price: '$19.99',
    category: 'Curries',
    emoji: '🥣',
    spicy: true,
  },
  {
    name: 'Palak Paneer',
    description: 'Cottage cheese in a vibrant spinach and cream sauce',
    price: '$14.99',
    category: 'Curries',
    emoji: '🥬',
  },
  {
    name: 'Gulab Jamun',
    description: 'Sweet dumplings soaked in rose-scented sugar syrup',
    price: '$5.99',
    category: 'Desserts',
    emoji: '🍮',
    popular: true,
  },
  {
    name: 'Rasmalai',
    description: 'Soft cheese patties in sweetened, flavored milk',
    price: '$6.99',
    category: 'Desserts',
    emoji: '🍰',
  },
  {
    name: 'Kulfi',
    description: 'Traditional Indian ice cream with cardamom and pistachios',
    price: '$5.49',
    category: 'Desserts',
    emoji: '🍨',
  },
];

const categories = ['All', 'Tandoori', 'Breads', 'Rice', 'Curries', 'Desserts'];

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (itemName: string) => {
    setCart(prev => ({
      ...prev,
      [itemName]: (prev[itemName] || 0) + 1
    }));
    setNotificationMessage(`${itemName} added to cart!`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0);

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-24 right-6 z-50 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl shadow-green-900/50 animate-slide-in-right border border-green-400/30">
          <div className="flex items-center space-x-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-semibold">{notificationMessage}</span>
          </div>
        </div>
      )}

      {/* Cart Badge */}
      {cartCount > 0 && (
        <div className="fixed top-24 left-6 z-50 bg-gradient-to-r from-red-600 to-pink-600 text-white px-6 py-3 rounded-full shadow-2xl shadow-red-900/50 border border-red-400/30 animate-bounce-subtle">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-semibold">{cartCount} items in cart</span>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-gray-950 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Our Menu
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-pink-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-xl leading-relaxed">
            Explore our collection of authentic fire-baked delicacies, each prepared with passion and traditional techniques
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-black/80 backdrop-blur-xl border-b border-red-900/20 py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white shadow-lg shadow-pink-900/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-red-900/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-16 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-pink-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-900/30 group-hover:border-pink-600/50 transition-all overflow-hidden h-full flex flex-col">
                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                    {item.popular && (
                      <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                        <span>⭐</span>
                        <span>Popular</span>
                      </span>
                    )}
                    {item.spicy && (
                      <span className="bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                        <span>🌶️</span>
                        <span>Spicy</span>
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-6xl mb-4">{item.emoji}</div>
                    <h3 className="text-2xl font-semibold mb-2 bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 flex-1">{item.description}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-red-900/30">
                      <span className="text-3xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                        {item.price}
                      </span>
                      <button
                        onClick={() => addToCart(item.name)}
                        className="group/btn relative px-6 py-2 rounded-full overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 transition-transform group-hover/btn:scale-110"></div>
                        <span className="relative text-white font-semibold flex items-center space-x-2">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <span>Add</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-400 text-xl">No items found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Dietary Information
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🌱', title: 'Vegetarian Options', desc: 'Wide variety of veggie dishes' },
              { icon: '🌶️', title: 'Spice Levels', desc: 'Customizable heat levels' },
              { icon: '🥜', title: 'Allergen Info', desc: 'Available upon request' },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-red-900/30">
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold text-red-400 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
