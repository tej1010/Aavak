import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Coins, Gift, ShoppingBag, Star, Users, Calendar, Trophy, Target, Zap } from 'lucide-react';

const AavakCoins: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const coinBalance = 4300;
  const coinValue = 0.1; // 1 coin = ₹0.10
  const totalEarned = 8750;
  const totalRedeemed = 4450;

  const earningActivities = [
    { activity: 'Purchase', coins: 50, description: 'Earned from order #AAV12345678', date: '2024-01-20', icon: <ShoppingBag className="w-4 h-4" /> },
    { activity: 'Review', coins: 25, description: 'Product review for Wireless Earbuds', date: '2024-01-19', icon: <Star className="w-4 h-4" /> },
    { activity: 'Referral', coins: 200, description: 'Friend joined using your code', date: '2024-01-18', icon: <Users className="w-4 h-4" /> },
    { activity: 'Daily Login', coins: 10, description: 'Daily login bonus', date: '2024-01-17', icon: <Calendar className="w-4 h-4" /> },
    { activity: 'Purchase', coins: 75, description: 'Earned from order #AAV12345677', date: '2024-01-15', icon: <ShoppingBag className="w-4 h-4" /> }
  ];

  const redemptionHistory = [
    { item: 'Discount Coupon', coins: 500, value: '₹50 Off', date: '2024-01-16', status: 'used' },
    { item: 'Free Delivery', coins: 100, value: 'Free Shipping', date: '2024-01-14', status: 'used' },
    { item: 'Cashback Bonus', coins: 1000, value: '₹100 Cashback', date: '2024-01-10', status: 'credited' }
  ];

  const rewardCatalog = [
    { id: 1, name: '₹10 Discount', coins: 100, description: 'Get ₹10 off on your next order', category: 'discount' },
    { id: 2, name: '₹25 Discount', coins: 250, description: 'Get ₹25 off on orders above ₹500', category: 'discount' },
    { id: 3, name: '₹50 Discount', coins: 500, description: 'Get ₹50 off on orders above ₹1000', category: 'discount' },
    { id: 4, name: 'Free Delivery', coins: 100, description: 'Free delivery on your next order', category: 'shipping' },
    { id: 5, name: 'Express Delivery', coins: 200, description: 'Get express delivery for free', category: 'shipping' },
    { id: 6, name: '₹100 Cashback', coins: 1000, description: 'Get ₹100 direct cashback to wallet', category: 'cashback' },
    { id: 7, name: 'Premium Support', coins: 300, description: '30 days of premium customer support', category: 'service' },
    { id: 8, name: 'Early Access', coins: 500, description: 'Early access to flash sales and new products', category: 'exclusive' }
  ];

  const coinEarningWays = [
    { method: 'Make a Purchase', coins: '2-5 coins per ₹100', icon: <ShoppingBag className="w-5 h-5" /> },
    { method: 'Write Product Reviews', coins: '25 coins per review', icon: <Star className="w-5 h-5" /> },
    { method: 'Refer Friends', coins: '200 coins per referral', icon: <Users className="w-5 h-5" /> },
    { method: 'Daily Login', coins: '10 coins per day', icon: <Calendar className="w-5 h-5" /> },
    { method: 'Complete Profile', coins: '100 coins one-time', icon: <Target className="w-5 h-5" /> },
    { method: 'Social Media Share', coins: '15 coins per share', icon: <Zap className="w-5 h-5" /> }
  ];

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
                <Link to="/my-account/track-order" className="block py-2 px-3 hover:bg-gray-50">Track Order</Link>
                <Link to="/my-account/coins" className="block py-2 px-3 bg-gray-100 font-medium">Aavak Coins</Link>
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
            <div className="flex items-center gap-2 mb-8">
              <Coins className="w-8 h-8 text-yellow-500" />
              <h1 className="text-2xl font-bold">Aavak Coins</h1>
            </div>

            {/* Coin Balance Overview */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="border border-gray-200 p-6 text-center bg-yellow-50">
                <Coins className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-yellow-600 mb-1">{coinBalance.toLocaleString()}</h3>
                <p className="text-gray-600 text-sm">Available Coins</p>
                <p className="text-xs text-gray-500 mt-1">Worth ₹{(coinBalance * coinValue).toFixed(0)}</p>
              </div>
              <div className="border border-gray-200 p-6 text-center">
                <Trophy className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-green-600 mb-1">{totalEarned.toLocaleString()}</h3>
                <p className="text-gray-600 text-sm">Total Earned</p>
              </div>
              <div className="border border-gray-200 p-6 text-center">
                <Gift className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-blue-600 mb-1">{totalRedeemed.toLocaleString()}</h3>
                <p className="text-gray-600 text-sm">Total Redeemed</p>
              </div>
              <div className="border border-gray-200 p-6 text-center">
                <Target className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-purple-600 mb-1">Gold</h3>
                <p className="text-gray-600 text-sm">Current Tier</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
              {[
                { key: 'overview', label: 'Overview' },
                { key: 'earn', label: 'Earn Coins' },
                { key: 'redeem', label: 'Redeem Rewards' },
                { key: 'history', label: 'History' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 border-b-2 font-medium transition-colors ${
                    activeTab === tab.key
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Recent Activity */}
                <div className="border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-4">Recent Coin Activity</h3>
                  <div className="space-y-3">
                    {earningActivities.slice(0, 3).map((activity, index) => (
                      <div key={index} className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-3">
                          <div className="text-green-600">{activity.icon}</div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">+{activity.coins}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">Quick Redeem</h3>
                    <div className="space-y-3">
                      {rewardCatalog.slice(0, 3).map((reward) => (
                        <div key={reward.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{reward.name}</p>
                            <p className="text-sm text-gray-600">{reward.coins} coins</p>
                          </div>
                          <button 
                            className={`px-3 py-1 text-sm ${
                              coinBalance >= reward.coins
                                ? 'bg-gray-900 text-white hover:bg-gray-800'
                                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            } transition-colors`}
                            disabled={coinBalance < reward.coins}
                          >
                            Redeem
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">Earn More Coins</h3>
                    <div className="space-y-3">
                      {coinEarningWays.slice(0, 3).map((way, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="text-yellow-500">{way.icon}</div>
                          <div>
                            <p className="font-medium text-sm">{way.method}</p>
                            <p className="text-xs text-gray-600">{way.coins}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'earn' && (
              <div className="space-y-6">
                <div className="border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-6">Ways to Earn Aavak Coins</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {coinEarningWays.map((way, index) => (
                      <div key={index} className="border border-gray-200 p-4 hover:border-gray-900 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="text-yellow-500">{way.icon}</div>
                          <h4 className="font-medium">{way.method}</h4>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{way.coins}</p>
                        <button className="bg-gray-900 text-white px-4 py-2 text-sm hover:bg-gray-800 transition-colors">
                          Start Earning
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'redeem' && (
              <div className="space-y-6">
                <div className="border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-6">Reward Catalog</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {rewardCatalog.map((reward) => (
                      <div key={reward.id} className="border border-gray-200 p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium">{reward.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{reward.description}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded ${
                            reward.category === 'discount' ? 'bg-green-100 text-green-800' :
                            reward.category === 'shipping' ? 'bg-blue-100 text-blue-800' :
                            reward.category === 'cashback' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {reward.category}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Coins className="w-4 h-4 text-yellow-500" />
                            <span className="font-bold">{reward.coins}</span>
                          </div>
                          <button 
                            className={`px-4 py-2 text-sm ${
                              coinBalance >= reward.coins
                                ? 'bg-gray-900 text-white hover:bg-gray-800'
                                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            } transition-colors`}
                            disabled={coinBalance < reward.coins}
                          >
                            {coinBalance >= reward.coins ? 'Redeem' : 'Not Enough Coins'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="space-y-6">
                {/* Earning History */}
                <div className="border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-4">Earning History</h3>
                  <div className="space-y-3">
                    {earningActivities.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                        <div className="flex items-center gap-3">
                          <div className="text-green-600">{activity.icon}</div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">+{activity.coins}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redemption History */}
                <div className="border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-4">Redemption History</h3>
                  <div className="space-y-3">
                    {redemptionHistory.map((redemption, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                        <div className="flex items-center gap-3">
                          <Gift className="w-4 h-4 text-blue-600" />
                          <div>
                            <p className="font-medium">{redemption.item}</p>
                            <p className="text-sm text-gray-600">{redemption.value}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-600">-{redemption.coins}</p>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-1 rounded ${
                              redemption.status === 'used' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                            }`}>
                              {redemption.status}
                            </span>
                            <p className="text-xs text-gray-500">{redemption.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AavakCoins;