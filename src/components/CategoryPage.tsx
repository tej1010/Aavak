import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Filter, Grid, List, Star, ShoppingCart, Heart, ChevronRight } from 'lucide-react';
import LoginModal from './LoginModal';
import { categories, products } from '../data/mockData';
import { Product } from '../types';

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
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

  const category = categories.find(cat => cat.id === categoryId);
  const categoryProducts = products.filter(product => product.category === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return b.reviews - a.reviews; // popular
    }
  });

  const filteredProducts = sortedProducts.filter(
    product => product.price >= priceRange[0] && product.price <= priceRange[1]
  );

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <Link to={`/product/${product.id}`} className="block">
      <div className="border border-gray-200 hover:border-gray-900 transition-colors bg-white relative">
        <div className="aspect-square bg-gray-100 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {/* Product Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.tags.slice(0, 2).map((tag, index) => (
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
          {/* Product Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.tags.slice(0, 2).map((tag, index) => (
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
        <div className="p-4">
          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-gray-600">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {product.discount && (
            <span className="text-sm text-green-600 font-medium">{product.discount}</span>
          )}
          <p className="text-sm text-gray-500 mt-2">by {product.seller}</p>
        </div>
      </div>
    </Link>
  );

  const ProductListItem: React.FC<{ product: Product }> = ({ product }) => (
    <Link to={`/product/${product.id}`} className="block">
      <div className="border border-gray-200 hover:border-gray-900 transition-colors bg-white p-4 relative">
        <div className="flex gap-4">
          <div className="w-32 h-32 bg-gray-100 flex-shrink-0 overflow-hidden relative">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {/* Product Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="absolute top-1 left-1 flex flex-col gap-1">
                {product.tags.slice(0, 1).map((tag, index) => (
                  <span
                    key={index}
                    className={`text-xs px-1 py-0.5 font-medium ${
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
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-gray-600">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
            </div>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                {product.discount && (
                  <span className="text-sm text-green-600 font-medium">{product.discount}</span>
                )}
                <p className="text-sm text-gray-500">by {product.seller}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 hover:border-gray-900 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );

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

      {/* Category Hero */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-32 h-32 bg-gray-100 flex-shrink-0 overflow-hidden">
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{category.description}</p>
              <p className="text-gray-500">{category.productCount} products available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Controls */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-medium">Filters:</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none w-full sm:w-auto"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                </select>
                <div className="flex items-center gap-2">
                  <span className="text-sm whitespace-nowrap">Price:</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="50000" 
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-24"
                  />
                  <span className="text-sm whitespace-nowrap">₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 w-full lg:w-auto justify-between lg:justify-end">
              <span className="text-sm text-gray-600">{filteredProducts.length} products</span>
              <div className="flex border border-gray-300">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'hover:bg-gray-100'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'hover:bg-gray-100'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid/List */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-8">
            {/* Sidebar - Categories */}
            <div className="w-80 flex-shrink-0 hidden xl:block">
              <div className="sticky top-24">
                <h3 className="text-lg font-bold mb-4">All Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <div key={cat.id} className="border border-gray-200">
                      <Link 
                        to={`/category/${cat.id}`}
                        className={`flex items-center justify-between p-3 hover:bg-gray-50 transition-colors ${
                          cat.id === categoryId ? 'bg-gray-100 font-medium' : ''
                        }`}
                      >
                        <span>{cat.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">({cat.productCount})</span>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      </Link>
                      
                      {/* Subcategories */}
                      {cat.subcategories && cat.id === categoryId && (
                        <div className="bg-gray-50 border-t border-gray-200">
                          {cat.subcategories.map((subcat) => (
                            <Link
                              key={subcat.id}
                              to={`/category/${cat.id}?subcategory=${subcat.id}`}
                              className="block px-6 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <span>{subcat.name}</span>
                                <span className="text-xs text-gray-400">({subcat.productCount})</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                      
                      {/* Show subcategories for other categories on hover */}
                      {cat.subcategories && cat.id !== categoryId && (
                        <div className="hidden group-hover:block bg-gray-50 border-t border-gray-200">
                          {cat.subcategories.slice(0, 3).map((subcat) => (
                            <Link
                              key={subcat.id}
                              to={`/category/${cat.id}?subcategory=${subcat.id}`}
                              className="block px-6 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <span>{subcat.name}</span>
                                <span className="text-xs text-gray-400">({subcat.productCount})</span>
                              </div>
                            </Link>
                          ))}
                          {cat.subcategories.length > 3 && (
                            <div className="px-6 py-2 text-xs text-gray-500">
                              +{cat.subcategories.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Quick Filters */}
                <div className="mt-8">
                  <h4 className="font-bold mb-4">Quick Filters</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">Free Delivery</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">On Sale</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">4+ Star Rating</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">Local Sellers</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xl text-gray-500">No products found matching your criteria.</p>
                </div>
              ) : (
                <div className={
                  viewMode === 'grid' 
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6" 
                    : "space-y-4"
                }>
                  {filteredProducts.map((product) => 
                    viewMode === 'grid' ? (
                      <ProductCard key={product.id} product={product} />
                    ) : (
                      <ProductListItem key={product.id} product={product} />
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default CategoryPage;