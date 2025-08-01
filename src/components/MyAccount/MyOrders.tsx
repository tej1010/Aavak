import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, Star, Eye, RotateCcw, MessageSquare, ShoppingCart } from 'lucide-react';

const MyOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  const orders = [
    {
      id: 'AAV12345678',
      date: '2024-01-15',
      status: 'delivered',
      total: 2899,
      items: [
        {
          id: 'e1',
          name: 'Wireless Bluetooth Earbuds',
          image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400',
          price: 899,
          quantity: 2
        },
        {
          id: 'f1',
          name: 'Cotton T-Shirt Combo Pack',
          image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
          price: 399,
          quantity: 1
        }
      ],
      deliveryDate: '2024-01-18',
      canReview: true,
      canReturn: true
    },
    {
      id: 'AAV12345679',
      date: '2024-01-20',
      status: 'shipped',
      total: 15999,
      items: [
        {
          id: 'e2',
          name: 'Smartphone 128GB',
          image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400',
          price: 15999,
          quantity: 1
        }
      ],
      estimatedDelivery: '2024-01-25',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'AAV12345680',
      date: '2024-01-22',
      status: 'processing',
      total: 1299,
      items: [
        {
          id: 'f2',
          name: 'Denim Jeans Regular Fit',
          image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400',
          price: 1299,
          quantity: 1
        }
      ],
      estimatedDelivery: '2024-01-28'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-orange-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'shipped':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'processing':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'all') return true;
    return order.status === activeTab;
  });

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
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="border border-gray-200 p-6">
              <h3 className="font-bold mb-4">My Account</h3>
              <nav className="space-y-2">
                <Link to="/my-account/profile" className="block py-2 px-3 hover:bg-gray-50">My Profile</Link>
                <Link to="/my-account/orders" className="block py-2 px-3 bg-gray-100 font-medium">My Orders</Link>
                <Link to="/my-account/track-order" className="block py-2 px-3 hover:bg-gray-50">Track Order</Link>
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
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-6">My Orders</h1>
              
              {/* Order Tabs */}
              <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
                {[
                  { key: 'all', label: 'All Orders', count: orders.length },
                  { key: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
                  { key: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
                  { key: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 border-b-2 font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab.key
                        ? 'border-gray-900 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Orders List */}
            <div className="space-y-6">
              {filteredOrders.map((order) => (
                <div key={order.id} className="border border-gray-200 p-6">
                  {/* Order Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 pb-4 border-b border-gray-200 gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div>
                        <h3 className="font-bold text-lg">Order #{order.id}</h3>
                        <p className="text-sm text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1 border rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="text-sm font-medium capitalize">{order.status}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">₹{order.total.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">{order.items.length} item(s)</p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-3 mb-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-16 h-16 bg-gray-100 flex-shrink-0 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                            <span className="font-medium">₹{item.price.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-gray-200 gap-4">
                    <div className="text-sm text-gray-600">
                      {order.status === 'delivered' && order.deliveryDate && (
                        <span>Delivered on {new Date(order.deliveryDate).toLocaleDateString()}</span>
                      )}
                      {order.status === 'shipped' && order.estimatedDelivery && (
                        <span>Expected delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</span>
                      )}
                      {order.status === 'processing' && order.estimatedDelivery && (
                        <span>Expected delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      <button className="flex items-center gap-2 border border-gray-300 px-3 py-2 text-sm hover:border-gray-900 transition-colors">
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">View Details</span>
                        <span className="sm:hidden">View</span>
                      </button>
                      
                      {order.status === 'shipped' && (
                        <button className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 text-sm hover:bg-blue-700 transition-colors">
                          <Truck className="w-4 h-4" />
                          <span className="hidden sm:inline">Track Order</span>
                          <span className="sm:hidden">Track</span>
                        </button>
                      )}
                      
                      {order.canReview && (
                        <button className="flex items-center gap-2 bg-yellow-600 text-white px-3 py-2 text-sm hover:bg-yellow-700 transition-colors">
                          <Star className="w-4 h-4" />
                          <span className="hidden sm:inline">Write Review</span>
                          <span className="sm:hidden">Review</span>
                        </button>
                      )}
                      
                      {order.canReturn && (
                        <button className="flex items-center gap-2 border border-red-300 text-red-600 px-3 py-2 text-sm hover:border-red-600 transition-colors">
                          <RotateCcw className="w-4 h-4" />
                          <span className="hidden sm:inline">Return</span>
                        </button>
                      )}
                      
                      <button className="flex items-center gap-2 border border-gray-300 px-3 py-2 text-sm hover:border-gray-900 transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        <span className="hidden sm:inline">Support</span>
                      </button>
                      
                      <button className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 text-sm hover:bg-blue-700 transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                        <span className="hidden sm:inline">Buy Again</span>
                        <span className="sm:hidden">Buy</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-500 mb-6">You haven't placed any orders in this category yet.</p>
                <Link 
                  to="/"
                  className="bg-gray-900 text-white px-6 py-3 hover:bg-gray-800 transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;