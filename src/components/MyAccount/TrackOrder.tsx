import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, User } from 'lucide-react';

const TrackOrder: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);

  const handleTrack = () => {
    // Mock tracking data
    if (trackingNumber === 'AAV12345679' || trackingNumber === 'TRK123456789') {
      setTrackingResult({
        orderNumber: 'AAV12345679',
        status: 'shipped',
        estimatedDelivery: '2024-01-25',
        currentLocation: 'Mumbai Distribution Center',
        trackingSteps: [
          {
            status: 'completed',
            title: 'Order Placed',
            description: 'Your order has been confirmed',
            time: '2024-01-20 10:30 AM',
            location: 'Aavak Warehouse'
          },
          {
            status: 'completed',
            title: 'Order Processed',
            description: 'Your order is being prepared',
            time: '2024-01-20 02:15 PM',
            location: 'Aavak Warehouse'
          },
          {
            status: 'completed',
            title: 'Shipped',
            description: 'Your order has been dispatched',
            time: '2024-01-21 09:00 AM',
            location: 'Mumbai Sorting Facility'
          },
          {
            status: 'current',
            title: 'In Transit',
            description: 'Your order is on the way',
            time: '2024-01-22 11:45 AM',
            location: 'Mumbai Distribution Center'
          },
          {
            status: 'pending',
            title: 'Out for Delivery',
            description: 'Your order is out for delivery',
            time: 'Expected: 2024-01-25 09:00 AM',
            location: 'Local Delivery Hub'
          },
          {
            status: 'pending',
            title: 'Delivered',
            description: 'Package delivered successfully',
            time: 'Expected: 2024-01-25 06:00 PM',
            location: 'Your Address'
          }
        ],
        deliveryAddress: {
          name: 'John Doe',
          phone: '+91 98765 43210',
          address: '123 Main Street, Apartment 4B, Mumbai, Maharashtra 400001'
        },
        items: [
          {
            name: 'Smartphone 128GB',
            image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400',
            quantity: 1
          }
        ]
      });
    } else {
      setTrackingResult({ error: 'Order not found. Please check your tracking number.' });
    }
  };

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
              <button className="bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="border border-gray-200 p-6">
              <h3 className="font-bold mb-4">My Account</h3>
              <nav className="space-y-2">
                <Link to="/my-account/profile" className="block py-2 px-3 hover:bg-gray-50">My Profile</Link>
                <Link to="/my-account/orders" className="block py-2 px-3 hover:bg-gray-50">My Orders</Link>
                <Link to="/my-account/track-order" className="block py-2 px-3 bg-gray-100 font-medium">Track Order</Link>
                <Link to="/my-account/coins" className="block py-2 px-3 hover:bg-gray-50">Aavak Coins</Link>
                <Link to="/my-account/wallet" className="block py-2 px-3 hover:bg-gray-50">Wallet Dashboard</Link>
                <Link to="/my-account/referral" className="block py-2 px-3 hover:bg-gray-50">Referral Dashboard</Link>
                <Link to="/my-account/wishlist" className="block py-2 px-3 hover:bg-gray-50">My Wishlist</Link>
                <Link to="/my-account/notifications" className="block py-2 px-3 hover:bg-gray-50">Notifications</Link>
                <Link to="/my-account/support" className="block py-2 px-3 hover:bg-gray-50">Support Tickets</Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h1 className="text-2xl font-bold mb-8">Track Your Order</h1>

            {/* Search Section */}
            <div className="border border-gray-200 p-6 mb-8">
              <h2 className="text-lg font-bold mb-4">Enter Tracking Information</h2>
              <div className="flex gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Enter order number or tracking ID (try: AAV12345679)"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                  />
                </div>
                <button 
                  onClick={handleTrack}
                  className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 hover:bg-gray-800 transition-colors"
                >
                  <Search className="w-5 h-5" />
                  Track Order
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                You can find your order number in your email confirmation or order history.
              </p>
            </div>

            {/* Tracking Results */}
            {trackingResult && (
              <div className="space-y-6">
                {trackingResult.error ? (
                  <div className="border border-red-200 bg-red-50 p-6 text-center">
                    <Package className="w-12 h-12 text-red-400 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-red-800 mb-2">Order Not Found</h3>
                    <p className="text-red-600">{trackingResult.error}</p>
                  </div>
                ) : (
                  <>
                    {/* Order Summary */}
                    <div className="border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold">Order #{trackingResult.orderNumber}</h3>
                          <p className="text-gray-600">Expected delivery: {new Date(trackingResult.estimatedDelivery).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-blue-600">
                            <Truck className="w-5 h-5" />
                            <span className="font-medium capitalize">{trackingResult.status}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">Currently at: {trackingResult.currentLocation}</p>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="border-t border-gray-200 pt-4">
                        <h4 className="font-medium mb-3">Items in this order:</h4>
                        <div className="space-y-2">
                          {trackingResult.items.map((item: any, index: number) => (
                            <div key={index} className="flex gap-3">
                              <div className="w-12 h-12 bg-gray-100 flex-shrink-0 overflow-hidden">
                                <img 
                                  src={item.image} 
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Tracking Timeline */}
                    <div className="border border-gray-200 p-6">
                      <h3 className="text-lg font-bold mb-6">Tracking Timeline</h3>
                      <div className="space-y-6">
                        {trackingResult.trackingSteps.map((step: any, index: number) => (
                          <div key={index} className="flex gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              step.status === 'completed' 
                                ? 'bg-green-100 text-green-600' 
                                : step.status === 'current'
                                ? 'bg-blue-100 text-blue-600'
                                : 'bg-gray-100 text-gray-400'
                            }`}>
                              {step.status === 'completed' ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : step.status === 'current' ? (
                                <Clock className="w-5 h-5" />
                              ) : (
                                <Package className="w-5 h-5" />
                              )}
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
                                  <p className="text-gray-600 text-sm">{step.description}</p>
                                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                    <MapPin className="w-3 h-3" />
                                    <span>{step.location}</span>
                                  </div>
                                </div>
                                <span className="text-xs text-gray-500">{step.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Address */}
                    <div className="border border-gray-200 p-6">
                      <h3 className="text-lg font-bold mb-4">Delivery Address</h3>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">{trackingResult.deliveryAddress.name}</span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">{trackingResult.deliveryAddress.phone}</span>
                          </div>
                          <p className="text-gray-600">{trackingResult.deliveryAddress.address}</p>
                        </div>
                      </div>
                    </div>

                    {/* Help Section */}
                    <div className="border border-gray-200 p-6">
                      <h3 className="text-lg font-bold mb-4">Need Help?</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <button className="flex items-center gap-2 border border-gray-300 p-4 hover:border-gray-900 transition-colors">
                          <Phone className="w-5 h-5 text-gray-600" />
                          <div className="text-left">
                            <p className="font-medium">Call Support</p>
                            <p className="text-sm text-gray-600">1800-123-4567</p>
                          </div>
                        </button>
                        <Link 
                          to="/my-account/support"
                          className="flex items-center gap-2 border border-gray-300 p-4 hover:border-gray-900 transition-colors"
                        >
                          <Package className="w-5 h-5 text-gray-600" />
                          <div className="text-left">
                            <p className="font-medium">Report Issue</p>
                            <p className="text-sm text-gray-600">Create support ticket</p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;