import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Trash2, Heart, ShoppingBag, Tag, Truck, Gift } from 'lucide-react';
import LoginModal from './LoginModal';
import { products } from '../data/mockData';

interface CartItem {
  id: string;
  quantity: number;
}

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 'e1', quantity: 2 },
    { id: 'f1', quantity: 1 },
    { id: 'h1', quantity: 1 }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLoginSuccess = (userData: { name: string; email: string }) => {
    setIsLoggedIn(true);
    setUser(userData);
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(id);
      return;
    }
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const moveToWishlist = (id: string) => {
    removeItem(id);
    // In a real app, this would add to wishlist
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'aavak10') {
      setAppliedPromo('AAVAK10');
    } else if (promoCode.toLowerCase() === 'welcome20') {
      setAppliedPromo('WELCOME20');
    }
    setPromoCode('');
  };

  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.id);
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter(Boolean);

  const subtotal = cartProducts.reduce((sum, item) => sum + (item!.price * item!.quantity), 0);
  const promoDiscount = appliedPromo === 'AAVAK10' ? subtotal * 0.1 : appliedPromo === 'WELCOME20' ? subtotal * 0.2 : 0;
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal - promoDiscount + deliveryFee;

  const cashbackEarned = Math.floor(total * 0.02); // 2% cashback

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 hover:text-gray-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <div className="text-2xl font-bold tracking-tight">AAVAK</div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm">Wallet: ₹2,070</div>
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <Link to="/my-account/profile" className="bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors">
                    My Account
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="border border-gray-300 px-4 py-2 text-sm font-medium hover:border-gray-900 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setLoginModalOpen(true)}
                  className="bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Cart Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 mb-8">
          <ShoppingBag className="w-6 h-6" />
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <span className="text-gray-500">({cartItems.length} items)</span>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Add some products to get started!</p>
            <Link 
              to="/" 
              className="bg-gray-900 text-white px-8 py-3 text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 order-2 lg:order-1">
              {cartProducts.map((item) => (
                <div key={item!.id} className="border border-gray-200 p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-24 h-24 bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img 
                        src={item!.image} 
                        alt={item!.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{item!.name}</h3>
                          <p className="text-sm text-gray-500">by {item!.seller}</p>
                          {item!.tags && item!.tags.length > 0 && (
                            <div className="flex gap-1 mt-1">
                              {item!.tags.slice(0, 2).map((tag, index) => (
                                <span
                                  key={index}
                                  className={`text-xs px-2 py-1 font-medium ${
                                    tag === 'BestSeller'
                                      ? 'bg-yellow-500 text-white'
                                      : tag === 'Aavak Recommended'
                                      ? 'bg-blue-500 text-white'
                                      : tag === 'Fast Selling'
                                      ? 'bg-red-500 text-white'
                                      : tag === 'Sponsored'
                                      ? 'bg-green-500 text-white'
                                      : 'bg-gray-500 text-white'
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <button 
                          onClick={() => removeItem(item!.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">₹{item!.price.toLocaleString()}</span>
                          {item!.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              ₹{item!.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item!.id, item!.quantity - 1)}
                              className="p-1 border border-gray-300 hover:border-gray-900 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center">{item!.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item!.id, item!.quantity + 1)}
                              className="p-1 border border-gray-300 hover:border-gray-900 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => moveToWishlist(item!.id)}
                            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <Heart className="w-4 h-4" />
                            <span className="hidden sm:inline">Save</span>
                          </button>
                        </div>
                      </div>
                      
                      <div className="mt-2 text-right">
                        <span className="text-sm text-gray-600">
                          Subtotal: ₹{(item!.price * item!.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6 order-1 lg:order-2">
              {/* Promo Code */}
              <div className="border border-gray-200 p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  Promo Code
                </h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                  />
                  <button 
                    onClick={applyPromoCode}
                    className="bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition-colors whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <div className="text-sm text-green-600">
                    ✓ {appliedPromo} applied successfully!
                  </div>
                )}
                <div className="text-xs text-gray-500 mt-2">
                  Try: AAVAK10 (10% off) or WELCOME20 (20% off)
                </div>
              </div>

              {/* Order Summary */}
              <div className="border border-gray-200 p-6">
                <h3 className="font-bold mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo Discount ({appliedPromo})</span>
                      <span>-₹{promoDiscount.toLocaleString()}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1">
                      <Truck className="w-4 h-4" />
                      Delivery Fee
                    </span>
                    <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  
                  {deliveryFee > 0 && (
                    <div className="text-xs text-gray-500">
                      Add ₹{(500 - subtotal).toLocaleString()} more for free delivery
                    </div>
                  )}
                  
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-3 border border-green-200">
                    <div className="flex items-center gap-2 text-green-700">
                      <Gift className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        You'll earn ₹{cashbackEarned} cashback!
                      </span>
                    </div>
                  </div>
                </div>
                
                <Link 
                  to="/checkout"
                  className="w-full bg-gray-900 text-white py-3 text-center font-medium hover:bg-gray-800 transition-colors mt-6 block"
                >
                  Proceed to Checkout
                </Link>
                
                <Link 
                  to="/"
                  className="w-full border border-gray-300 py-3 text-center font-medium hover:border-gray-900 transition-colors mt-3 block"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default CartPage;