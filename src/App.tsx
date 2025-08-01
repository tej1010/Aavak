import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, DollarSign, TrendingUp, Search, Gift, Send, Rocket, Target, Calculator, Clock, ShoppingCart, Siren as Fire, Package, Users, MapPin, Tag, Shield, Truck, CheckCircle, Star, MessageCircle, Smartphone, Store, Coins, BookOpen, ArrowRight, Instagram, Facebook, Youtube, Menu, X, User, ChevronDown } from 'lucide-react';
import LoginModal from './components/LoginModal';
import CategoryPage from './components/CategoryPage';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import MyProfile from './components/MyAccount/MyProfile';
import MyOrders from './components/MyAccount/MyOrders';
import TrackOrder from './components/MyAccount/TrackOrder';
import AavakCoins from './components/MyAccount/AavakCoins';
import { categories } from './data/mockData';

const HomePage: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const handleLoginSuccess = (userData: { name: string; email: string }) => {
    setIsLoggedIn(true);
    setUser(userData);
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setShowAccountDropdown(false);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashDeals = [
    { name: "Wireless Earbuds", price: "₹899", originalPrice: "₹1,499", discount: "Save ₹600" },
    { name: "T-shirt Combo", price: "₹399", originalPrice: "₹799", discount: "Buy 1 Get 1" },
    { name: "Kitchen Essentials", price: "₹2,499", originalPrice: "₹3,570", discount: "Extra 30% Off" }
  ];

  const whyAavakPoints = [
    { icon: <Tag className="w-5 h-5" />, text: "Lowest Prices, Guaranteed" },
    { icon: <Gift className="w-5 h-5" />, text: "Earn Cashback & Referral Income" },
    { icon: <ShoppingCart className="w-5 h-5" />, text: "1,000+ Verified Sellers" },
    { icon: <Truck className="w-5 h-5" />, text: "Quick & Reliable Delivery" },
    { icon: <Shield className="w-5 h-5" />, text: "100% Buyer Protection" }
  ];

  const testimonials = [
    { text: "I earned ₹2,300 in one month just by referring my friends!", author: "Amit, Surat" },
    { text: "Great prices and fast delivery. Love the cashback!", author: "Pooja, Jaipur" }
  ];

  const blogPosts = [
    "5 Ways to Earn ₹5,000/month from Referrals",
    "Top 10 Flash Deals This Week",
    "Aavak Success Stories: From Buyer to Seller"
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold tracking-tight">AAVAK</Link>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="hover:text-gray-600 transition-colors">Shop</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Categories</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Deals</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Refer & Earn</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Sell</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <div className="text-sm whitespace-nowrap">Wallet: ₹2,070</div>
              {isLoggedIn ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowAccountDropdown(!showAccountDropdown)}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    My Account
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showAccountDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg z-50">
                      <div className="p-3 border-b border-gray-200">
                        <p className="font-medium text-gray-900">{user?.name || 'User'}</p>
                        <p className="text-sm text-gray-500">{user?.email || 'user@example.com'}</p>
                      </div>
                      <div className="py-1">
                        <Link to="/my-account/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</Link>
                        <Link to="/my-account/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Orders</Link>
                        <Link to="/my-account/track-order" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Track Order</Link>
                        <Link to="/my-account/coins" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Aavak Coins</Link>
                        <Link to="/my-account/wallet" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Wallet</Link>
                        <Link to="/my-account/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Wishlist</Link>
                        <div className="border-t border-gray-200">
                          <button 
                            onClick={handleLogout}
                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                          >
                            Logout
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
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

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              <a href="#" className="block hover:text-gray-600">Shop</a>
              <a href="#" className="block hover:text-gray-600">Categories</a>
              <a href="#" className="block hover:text-gray-600">Deals</a>
              <a href="#" className="block hover:text-gray-600">Refer & Earn</a>
              <a href="#" className="block hover:text-gray-600">Sell</a>
              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm mb-2">Wallet: ₹2,070</div>
                {isLoggedIn ? (
                  <div className="space-y-2">
                    <div className="text-sm font-medium">{user?.name || 'User'}</div>
                    <div className="space-y-1">
                      <Link to="/my-account/profile" className="block text-sm text-gray-600 hover:text-gray-900">My Profile</Link>
                      <Link to="/my-account/orders" className="block text-sm text-gray-600 hover:text-gray-900">My Orders</Link>
                      <Link to="/my-account/track-order" className="block text-sm text-gray-600 hover:text-gray-900">Track Order</Link>
                      <Link to="/my-account/coins" className="block text-sm text-gray-600 hover:text-gray-900">Aavak Coins</Link>
                    </div>
                    <Link to="/my-account/profile" className="block bg-gray-900 text-white px-4 py-2 text-sm font-medium text-center">
                      My Account
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="block w-full border border-gray-300 px-4 py-2 text-sm font-medium hover:border-gray-900 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setLoginModalOpen(true)}
                    className="bg-gray-900 text-white px-4 py-2 text-sm font-medium w-full"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Section A: Hero Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Shop. Share. Earn.
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-600 max-w-4xl mx-auto">
            Welcome to Aavak — India's first shopping platform where every purchase pays you back.
          </p>
          <p className="text-lg mb-12 text-gray-500 max-w-2xl mx-auto">
            Discover quality products, invite your friends, and earn real rewards. It's shopping, but smarter.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </button>
            <button className="flex items-center gap-2 border border-gray-900 px-8 py-4 text-lg font-medium hover:bg-gray-900 hover:text-white transition-colors">
              <DollarSign className="w-5 h-5" />
              Refer & Earn
            </button>
            <button className="flex items-center gap-2 border border-gray-300 px-8 py-4 text-lg font-medium hover:border-gray-900 transition-colors">
              <TrendingUp className="w-5 h-5" />
              Become a Seller
            </button>
          </div>
        </div>
      </section>

      {/* Section B: Featured Product Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Our Top Categories</h2>
            <p className="text-xl text-gray-500">Everything you love, all in one place.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
            {categories.map((category, index) => (
              <Link key={index} to={`/category/${category.id}`} className="block">
                <div className="border border-gray-300 p-6 text-center hover:border-gray-900 transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-gray-200 mx-auto mb-4 overflow-hidden">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-medium">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.productCount} items</p>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <button className="flex items-center gap-2 mx-auto border border-gray-300 px-6 py-3 hover:border-gray-900 transition-colors">
              <Search className="w-5 h-5" />
              Browse All Categories
            </button>
          </div>
        </div>
      </section>

      {/* Section C: Shop & Earn Wallet Widget */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-50 border border-gray-300 p-8 max-w-md mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">Your Wallet</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Cashback Earned:</span>
                <span className="text-xl font-bold text-green-400">₹820</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Referral Income:</span>
                <span className="text-xl font-bold text-blue-400">₹1,250</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Aavak Coins:</span>
                <span className="text-xl font-bold text-yellow-400">4,300</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors flex-1 justify-center">
                <Gift className="w-4 h-4" />
                Redeem Now
              </button>
              <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 text-sm font-medium hover:border-gray-900 transition-colors flex-1 justify-center">
                <Send className="w-4 h-4" />
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Referral Program Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Earn While You Shop — or Even When You Don't!
              </h2>
              <p className="text-xl text-gray-500 mb-8">
                Invite your friends to Aavak and earn up to ₹200 per successful referral. The more you share, the more you earn.
              </p>
              <button className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors">
                <Rocket className="w-5 h-5" />
                Start Referring
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="border border-gray-300 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="w-6 h-6 text-blue-400" />
                  <h4 className="font-bold">Referral Leaderboard</h4>
                </div>
                <p className="text-gray-500">Compete with top earners!</p>
              </div>
              
              <div className="border border-gray-300 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Calculator className="w-6 h-6 text-green-400" />
                  <h4 className="font-bold">Earnings Estimator</h4>
                </div>
                <p className="text-gray-500">Refer 10 friends = Earn ₹2,000</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section E: Flash Sales / Daily Deals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className="w-6 h-6 text-red-400" />
              <h2 className="text-3xl md:text-4xl font-bold">Hurry! Today's Hottest Deals</h2>
            </div>
            <p className="text-xl text-gray-500 mb-6">These offers won't last long. Grab them before they're gone!</p>
            
            <div className="flex items-center justify-center gap-4 text-2xl font-mono mb-8">
              <div className="bg-red-600 px-3 py-2">{String(timeLeft.hours).padStart(2, '0')}</div>
              <span>:</span>
              <div className="bg-red-600 px-3 py-2">{String(timeLeft.minutes).padStart(2, '0')}</div>
              <span>:</span>
              <div className="bg-red-600 px-3 py-2">{String(timeLeft.seconds).padStart(2, '0')}</div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {flashDeals.map((deal, index) => (
              <div key={index} className="border border-gray-300 p-6 hover:border-gray-900 transition-colors">
                <div className="w-full h-40 bg-gray-200 mb-4"></div>
                <h3 className="font-bold mb-2">{deal.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl font-bold">{deal.price}</span>
                  <span className="text-gray-500 line-through">{deal.originalPrice}</span>
                </div>
                <p className="text-green-400 text-sm">{deal.discount}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="flex items-center gap-2 mx-auto bg-red-600 px-8 py-4 text-lg font-medium hover:bg-red-700 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              Shop Flash Sales
            </button>
          </div>
        </div>
      </section>

      {/* Section F: Bestsellers & Trending */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Fire className="w-6 h-6 text-orange-400" />
              <h2 className="text-3xl md:text-4xl font-bold">Trending on Aavak</h2>
            </div>
            <p className="text-xl text-gray-500">Don't miss what everyone else is buying. Our most-loved picks, just for you.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="border border-gray-300 p-4 hover:border-gray-900 transition-colors relative">
                <div className="w-full h-32 bg-gray-200 mb-3"></div>
                {/* Mock tags for trending products */}
                {item <= 3 && (
                  <div className="absolute top-6 left-6">
                    <span className={`text-xs px-2 py-1 font-medium ${
                      item === 1 ? 'bg-yellow-500 text-white' :
                      item === 2 ? 'bg-red-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {item === 1 ? 'BestSeller' : item === 2 ? 'Fast Selling' : 'Aavak Recommended'}
                    </span>
                  </div>
                )}
                <h4 className="font-medium mb-1">Product {item}</h4>
                <p className="text-lg font-bold">₹{999 + item * 100}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="flex items-center gap-2 mx-auto border border-gray-300 px-6 py-3 hover:border-gray-900 transition-colors">
              <Package className="w-5 h-5" />
              See What's Hot
            </button>
          </div>
        </div>
      </section>

      {/* Section H: Hyperlocal Shopping */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Shop Local, Support Local</h2>
          <p className="text-xl text-gray-500 mb-8">Discover trusted sellers near you with faster delivery and exclusive neighborhood deals.</p>
          
          <button className="flex items-center gap-2 mx-auto border border-gray-300 px-8 py-4 text-lg font-medium hover:border-gray-900 transition-colors">
            <MapPin className="w-5 h-5" />
            Find Local Deals
          </button>
        </div>
      </section>

      {/* Section I: Why Aavak */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Aavak?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyAavakPoints.map((point, index) => (
              <div key={index} className="flex items-center gap-4 p-6 border border-gray-300 hover:border-gray-900 transition-colors">
                <div className="text-green-400">{point.icon}</div>
                <span className="font-medium">{point.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section J: Real Reviews */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Shoppers Across India 🇮🇳</h2>
            <p className="text-xl text-gray-500">See what our community is saying.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="border border-gray-300 p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg mb-4">"{testimonial.text}"</p>
                <p className="text-gray-500">– {testimonial.author}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="flex items-center gap-2 mx-auto border border-gray-300 px-6 py-3 hover:border-gray-900 transition-colors">
              <MessageCircle className="w-5 h-5" />
              View More Reviews
            </button>
          </div>
        </div>
      </section>

      {/* Section K: Download App */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Smartphone className="w-8 h-8" />
            <h2 className="text-3xl md:text-4xl font-bold">Shop Smarter on the Go</h2>
          </div>
          <p className="text-xl text-gray-500 mb-8">Get app-only deals, faster checkout, and wallet access — all in your pocket.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 font-medium hover:bg-gray-800 transition-colors">
              <Smartphone className="w-5 h-5" />
              Download on Play Store
            </button>
            <button className="flex items-center gap-2 border border-gray-300 px-6 py-3 font-medium hover:border-gray-900 transition-colors">
              <Smartphone className="w-5 h-5" />
              Download on App Store
            </button>
          </div>
        </div>
      </section>

      {/* Section L: Become a Seller */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Grow Your Business with Aavak</h2>
          <p className="text-xl text-gray-500 mb-8">List your products, reach a nationwide audience, and enjoy zero hassle onboarding.</p>
          
          <button className="flex items-center gap-2 mx-auto bg-green-600 px-8 py-4 text-lg font-medium hover:bg-green-700 transition-colors">
            <Store className="w-5 h-5" />
            Start Selling Now
          </button>
        </div>
      </section>

      {/* Section M: Aavak Coins */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Coins className="w-8 h-8 text-yellow-400" />
            <h2 className="text-3xl md:text-4xl font-bold">Get Rewarded for Every Action</h2>
          </div>
          <p className="text-xl text-gray-500 mb-8">Earn Aavak Coins for shopping, reviewing, referring & more. Use them for discounts or free goodies.</p>
          
          <button className="flex items-center gap-2 mx-auto border border-yellow-400 text-yellow-400 px-6 py-3 hover:bg-yellow-400 hover:text-white transition-colors">
            <Gift className="w-5 h-5" />
            Check Your Coin Balance
          </button>
        </div>
      </section>

      {/* Section N: Blog Teasers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Tips, Tricks & Earnings Insights</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="border border-gray-300 p-6 hover:border-gray-900 transition-colors cursor-pointer">
                <div className="w-full h-32 bg-gray-200 mb-4"></div>
                <h3 className="font-bold text-lg">{post}</h3>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="flex items-center gap-2 mx-auto border border-gray-300 px-6 py-3 hover:border-gray-900 transition-colors">
              <BookOpen className="w-5 h-5" />
              Explore All Articles
            </button>
          </div>
        </div>
      </section>

      {/* Section O: Newsletter */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Don't Miss Out on Deals & Cashback</h2>
          <p className="text-xl text-gray-500 mb-8">Subscribe to get the latest offers, earnings tips, and feature updates.</p>
          
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-1 px-4 py-3 bg-white border border-gray-300 text-gray-900 placeholder-gray-500 focus:border-gray-900 focus:outline-none"
            />
            <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 font-medium hover:bg-gray-800 transition-colors">
              <ArrowRight className="w-5 h-5" />
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Section P: Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4">AAVAK</div>
              <p className="text-gray-500">India's first shopping platform where every purchase pays you back.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <div className="space-y-2 text-gray-500">
                <div><a href="#" className="hover:text-gray-900 transition-colors">About Us</a></div>
                <div><a href="#" className="hover:text-gray-900 transition-colors">Contact Us</a></div>
                <div><a href="#" className="hover:text-gray-900 transition-colors">Careers</a></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <div className="space-y-2 text-gray-500">
                <div><a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a></div>
                <div><a href="#" className="hover:text-gray-900 transition-colors">Terms & Conditions</a></div>
                <div><a href="#" className="hover:text-gray-900 transition-colors">Refund Policy</a></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 text-gray-500">
            <div>🇮🇳 India | Language: English | हिंदी (Coming Soon)</div>
            <div>© 2025 Aavak. All rights reserved.</div>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/product/:productId" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
        <Route path="/my-account/profile" element={<MyProfile />} />
        <Route path="/my-account/orders" element={<MyOrders />} />
        <Route path="/my-account/track-order" element={<TrackOrder />} />
        <Route path="/my-account/coins" element={<AavakCoins />} />
      </Routes>
    </Router>
  );
}

export default App;