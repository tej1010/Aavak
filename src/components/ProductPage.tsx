import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, Award, Plus, Minus, Rocket, Store, ThumbsUp, CheckCircle, Play, Image as ImageIcon, MessageSquare, Filter } from 'lucide-react';
import LoginModal from './LoginModal';
import { products } from '../data/mockData';
import { Review } from '../types';

const ProductPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'text' | 'image' | 'video'>('all');
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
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

  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const productImages = [product.image, product.image, product.image]; // Mock multiple images

  const filteredReviews = product.detailedReviews?.filter(review => {
    const typeMatch = reviewFilter === 'all' || review.type === reviewFilter;
    const ratingMatch = ratingFilter === null || review.rating === ratingFilter;
    return typeMatch && ratingMatch;
  }) || [];

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => {
    const count = product.detailedReviews?.filter(r => r.rating === rating).length || 0;
    const percentage = product.detailedReviews ? (count / product.detailedReviews.length) * 100 : 0;
    return { rating, count, percentage };
  });

  const handleBuyNow = () => {
    // In a real app, you would add the item to cart/session storage
    // For now, we'll navigate directly to checkout
    navigate('/checkout');
  };

  const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
    <div className="border border-gray-200 p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={review.userAvatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100'} 
            alt={review.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-medium">{review.userName}</h4>
              {review.verified && (
                <div className="flex items-center gap-1 text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-xs">Verified Purchase</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`w-4 h-4 ${
                      star <= review.rating 
                        ? 'fill-yellow-400 text-yellow-400' 
                        : 'text-gray-300'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">{review.date}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {review.type === 'image' && <ImageIcon className="w-4 h-4 text-blue-500" />}
          {review.type === 'video' && <Play className="w-4 h-4 text-red-500" />}
          {review.type === 'text' && <MessageSquare className="w-4 h-4 text-gray-500" />}
        </div>
      </div>
      
      <div>
        <h5 className="font-medium mb-2">{review.title}</h5>
        <p className="text-gray-600">{review.comment}</p>
      </div>
      
      {/* Media Content */}
      {review.media && review.media.length > 0 && (
        <div className="space-y-3">
          {review.type === 'image' && (
            <div className="flex gap-2 overflow-x-auto">
              {review.media.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`Review image ${index + 1}`}
                  className="w-20 h-20 object-cover border border-gray-200 flex-shrink-0 cursor-pointer hover:border-gray-400 transition-colors"
                />
              ))}
            </div>
          )}
          {review.type === 'video' && (
            <div className="relative">
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center border border-gray-200">
                <div className="text-center">
                  <Play className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Video Review</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
          <ThumbsUp className="w-4 h-4" />
          Helpful ({review.helpful})
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Heart className="w-4 h-4" />
          {review.likes} likes
        </div>
      </div>
    </div>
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

      {/* Breadcrumb */}
      <nav className="py-4 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <Link to={`/category/${product.category}`} className="hover:text-gray-900 capitalize">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </nav>

      {/* Product Details */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 overflow-hidden relative">
                <img 
                  src={productImages[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* Product Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className={`text-sm px-3 py-1 font-medium ${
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
              <div className="flex gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 border-2 overflow-hidden ${
                      selectedImage === index ? 'border-gray-900' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-gray-600">{product.description}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-5 h-5 ${
                        star <= Math.floor(product.rating) 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                  <span className="text-lg font-medium ml-2">{product.rating}</span>
                </div>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                {product.discount && (
                  <span className="text-lg text-green-600 font-medium">{product.discount}</span>
                )}
                <p className="text-gray-600">Sold by <span className="font-medium">{product.seller}</span></p>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-900">Quantity</label>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 hover:border-gray-900 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-medium px-4">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-gray-300 hover:border-gray-900 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 text-lg font-medium hover:bg-gray-800 transition-colors flex-1 justify-center">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="p-3 border border-gray-300 hover:border-gray-900 transition-colors">
                    <Heart className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={handleBuyNow}
                    className="flex items-center gap-2 bg-orange-600 text-white px-6 py-3 text-lg font-medium hover:bg-orange-700 transition-colors flex-1 justify-center"
                  >
                    <Rocket className="w-5 h-5" />
                    Buy Now
                  </button>
                  <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 text-lg font-medium hover:bg-green-700 transition-colors flex-1 justify-center">
                    <Store className="w-5 h-5" />
                    Sell
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Free Delivery</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Buyer Protection</span>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-5 h-5 text-orange-600" />
                  <span className="text-sm">Easy Returns</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span className="text-sm">Quality Assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews & Ratings</h2>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Rating Summary */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">{product.rating}</div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-5 h-5 ${
                        star <= Math.floor(product.rating) 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-gray-600">Based on {product.reviews} reviews</p>
              </div>
              
              {/* Rating Distribution */}
              <div className="space-y-2">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-sm w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-400 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Review Filters */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium">Filter by:</span>
                </div>
                
                {/* Type Filter */}
                <div className="flex gap-2">
                  {[
                    { key: 'all', label: 'All Reviews', icon: MessageSquare },
                    { key: 'text', label: 'Text', icon: MessageSquare },
                    { key: 'image', label: 'With Photos', icon: ImageIcon },
                    { key: 'video', label: 'With Videos', icon: Play }
                  ].map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => setReviewFilter(key as any)}
                      className={`flex items-center gap-1 px-3 py-1 text-sm border transition-colors ${
                        reviewFilter === key
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-300 hover:border-gray-900'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      {label}
                    </button>
                  ))}
                </div>
                
                {/* Rating Filter */}
                <div className="flex gap-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setRatingFilter(ratingFilter === rating ? null : rating)}
                      className={`flex items-center gap-1 px-3 py-1 text-sm border transition-colors ${
                        ratingFilter === rating
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-300 hover:border-gray-900'
                      }`}
                    >
                      {rating}★
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="text-sm text-gray-600">
                Showing {filteredReviews.length} of {product.detailedReviews?.length || 0} reviews
              </div>
            </div>
          </div>
          
          {/* Reviews List */}
          <div className="space-y-6">
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-500">No reviews found matching your criteria.</p>
              </div>
            )}
          </div>
          
          {/* Write Review Button */}
          <div className="text-center mt-8">
            <button className="bg-gray-900 text-white px-8 py-3 text-lg font-medium hover:bg-gray-800 transition-colors">
              Write a Review
            </button>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`} className="block">
                  <div className="border border-gray-200 hover:border-gray-900 transition-colors">
                    <div className="aspect-square bg-gray-100 overflow-hidden">
                      <img 
                        src={relatedProduct.image} 
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{relatedProduct.name}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-600">{relatedProduct.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">₹{relatedProduct.price.toLocaleString()}</span>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">₹{relatedProduct.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Login Modal */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default ProductPage;