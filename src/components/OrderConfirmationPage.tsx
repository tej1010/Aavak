import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, MapPin, Calendar, CreditCard, Gift, Download, Share2, Star, ArrowRight } from 'lucide-react';
import { products } from '../data/mockData';

const OrderConfirmationPage: React.FC = () => {
  const [orderNumber] = useState(`AAV${Date.now().toString().slice(-8)}`);
  const [estimatedDelivery] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  });

  // Mock order items
  const orderItems = [
    { ...products.find(p => p.id === 'e1')!, quantity: 2 },
    { ...products.find(p => p.id === 'f1')!, quantity: 1 },
    { ...products.find(p => p.id === 'h1')!, quantity: 1 }
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = subtotal * 0.1;
  const total = subtotal - discount;
  const cashbackEarned = Math.floor(total * 0.02);

  const [confettiVisible, setConfettiVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setConfettiVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const orderSteps = [
    { 
      status: 'completed', 
      title: 'Order Placed', 
      description: 'Your order has been confirmed',
      time: 'Just now',
      icon: <CheckCircle className="w-5 h-5" />
    },
    { 
      status: 'current', 
      title: 'Processing', 
      description: 'We are preparing your items',
      time: 'Within 2 hours',
      icon: <Package className="w-5 h-5" />
    },
    { 
      status: 'pending', 
      title: 'Shipped', 
      description: 'Your order is on the way',
      time: 'Tomorrow',
      icon: <Truck className="w-5 h-5" />
    },
    { 
      status: 'pending', 
      title: 'Delivered', 
      description: 'Package delivered to you',
      time: estimatedDelivery.split(',')[0],
      icon: <MapPin className="w-5 h-5" />
    }
  ];

  return (
    <div className="min-h-screen bg-white relative">
      {/* Confetti Effect */}
      {confettiVisible && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-gradient-to-b from-yellow-100/20 to-transparent animate-pulse"></div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold tracking-tight">AAVAK</Link>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm">Wallet: ₹{(2070 + cashbackEarned).toLocaleString()}</div>
              <button className="bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors">
                Login
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed! 🎉</h1>
          <p className="text-xl text-gray-600 mb-2">Thank you for shopping with Aavak</p>
          <p className="text-lg text-gray-500">Order #{orderNumber}</p>
        </div>

        {/* Cashback Earned */}
        <div className="bg-green-50 border border-green-200 p-6 mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Gift className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-green-800">Congratulations!</h2>
          </div>
          <p className="text-green-700">
            You've earned <span className="font-bold text-2xl">₹{cashbackEarned}</span> cashback on this order!
          </p>
          <p className="text-sm text-green-600 mt-1">
            Cashback has been added to your Aavak wallet
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="space-y-6">
            {/* Order Items */}
            <div className="border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4">Order Items</h3>
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">by {item.seller}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                        <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount Applied</span>
                  <span>-₹{discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Paid</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Method
              </h3>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Credit Card ending in 3456</p>
                  <p className="text-sm text-gray-500">Transaction ID: TXN{orderNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Tracking */}
          <div className="space-y-6">
            {/* Delivery Information */}
            <div className="border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Delivery Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Estimated Delivery: <strong>{estimatedDelivery}</strong></span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium">Delivering to:</p>
                    <p className="text-gray-600">
                      John Doe<br />
                      123 Main Street, Apartment 4B<br />
                      Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Tracking */}
            <div className="border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4">Order Tracking</h3>
              <div className="space-y-4">
                {orderSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.status === 'completed' 
                        ? 'bg-green-100 text-green-600' 
                        : step.status === 'current'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className={`font-medium ${
                            step.status === 'completed' ? 'text-green-600' :
                            step.status === 'current' ? 'text-blue-600' : 'text-gray-500'
                          }`}>
                            {step.title}
                          </h4>
                          <p className="text-sm text-gray-600">{step.description}</p>
                        </div>
                        <span className="text-xs text-gray-500">{step.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors">
                <Download className="w-4 h-4" />
                Download Invoice
              </button>
              
              <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 font-medium hover:border-gray-900 transition-colors">
                <Share2 className="w-4 h-4" />
                Share Order Details
              </button>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 border border-gray-200">
            <Package className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-bold mb-2">Track Your Order</h3>
            <p className="text-sm text-gray-600 mb-4">Get real-time updates on your delivery</p>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Track Now →
            </button>
          </div>
          
          <div className="text-center p-6 border border-gray-200">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
            <h3 className="font-bold mb-2">Rate & Review</h3>
            <p className="text-sm text-gray-600 mb-4">Share your experience with other shoppers</p>
            <button className="text-yellow-600 hover:text-yellow-800 text-sm font-medium">
              Write Review →
            </button>
          </div>
          
          <div className="text-center p-6 border border-gray-200">
            <Gift className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-bold mb-2">Refer & Earn</h3>
            <p className="text-sm text-gray-600 mb-4">Invite friends and earn more cashback</p>
            <button className="text-green-600 hover:text-green-800 text-sm font-medium">
              Refer Now →
            </button>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 text-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;