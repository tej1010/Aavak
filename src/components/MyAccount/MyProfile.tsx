import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, Camera, Edit3, Save, X } from 'lucide-react';

const MyProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+91 98765 43210',
    dateOfBirth: '1990-05-15',
    gender: 'male',
    bio: 'Passionate shopper and tech enthusiast. Love discovering new products on Aavak!'
  });

  const [addresses, setAddresses] = useState([
    {
      id: '1',
      label: 'Home',
      address: '123 Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      isDefault: true
    },
    {
      id: '2',
      label: 'Office',
      address: '456 Business Tower, Floor 12',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400070',
      isDefault: false
    }
  ]);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data if needed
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
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="border border-gray-200 p-6">
              <h3 className="font-bold mb-4">My Account</h3>
              <nav className="space-y-2">
                <Link to="/my-account/profile" className="block py-2 px-3 bg-gray-100 font-medium">My Profile</Link>
                <Link to="/my-account/orders" className="block py-2 px-3 hover:bg-gray-50">My Orders</Link>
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
          <div className="lg:col-span-3 space-y-6 order-1 lg:order-2">
            {/* Profile Header */}
            <div className="border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">My Profile</h1>
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span className="hidden sm:inline">Edit Profile</span>
                    <span className="sm:hidden">Edit</span>
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button 
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 hover:bg-green-700 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      <span className="hidden sm:inline">Save</span>
                    </button>
                    <button 
                      onClick={handleCancel}
                      className="flex items-center gap-2 border border-gray-300 px-4 py-2 hover:border-gray-900 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Profile Picture */}
                <div className="relative mx-auto sm:mx-0">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200" 
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-gray-900 text-white p-2 rounded-full hover:bg-gray-800 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Basic Info */}
                <div className="flex-1 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        />
                      ) : (
                        <p className="text-gray-900">{profileData.firstName}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        />
                      ) : (
                        <p className="text-gray-900">{profileData.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          />
                        ) : (
                          <p className="text-gray-900">{profileData.email}</p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          />
                        ) : (
                          <p className="text-gray-900">{profileData.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="date"
                            value={profileData.dateOfBirth}
                            onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          />
                        ) : (
                          <p className="text-gray-900">{new Date(profileData.dateOfBirth).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                      {isEditing ? (
                        <select
                          value={profileData.gender}
                          onChange={(e) => setProfileData({...profileData, gender: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      ) : (
                        <p className="text-gray-900 capitalize">{profileData.gender.replace('-', ' ')}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    {isEditing ? (
                      <textarea
                        value={profileData.bio}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        rows={3}
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-gray-600">{profileData.bio}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Saved Addresses */}
            <div className="border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Saved Addresses</h2>
                <button className="bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition-colors text-sm">
                  <span className="hidden sm:inline">Add New Address</span>
                  <span className="sm:hidden">Add Address</span>
                </button>
              </div>

              <div className="space-y-4">
                {addresses.map((address) => (
                  <div key={address.id} className="border border-gray-200 p-4">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-bold">{address.label}</span>
                          {address.isDefault && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Default</span>
                          )}
                        </div>
                        <div className="flex items-start gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            <p>{address.address}</p>
                            <p>{address.city}, {address.state} - {address.pincode}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border border-gray-200 p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">47</h3>
                <p className="text-gray-600">Total Orders</p>
              </div>
              <div className="border border-gray-200 p-6 text-center">
                <h3 className="text-2xl font-bold text-green-600 mb-2">₹12,450</h3>
                <p className="text-gray-600">Total Savings</p>
              </div>
              <div className="border border-gray-200 p-6 text-center">
                <h3 className="text-2xl font-bold text-blue-600 mb-2">4.8</h3>
                <p className="text-gray-600">Avg. Rating Given</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;