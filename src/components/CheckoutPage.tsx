import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, MapPin, User, Phone, Mail, Home, Gift, Shield, CheckCircle } from 'lucide-react';
import LoginModal from './LoginModal';
import { products } from '../data/mockData';

interface CartItem {
  id: string;
  quantity: number;
}

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  
  // Mock cart items
  const cartItems: CartItem[] = [
    { id: 'e1', quantity: 2 },
    { id: 'f1', quantity: 1 },
    { id: 'h1', quantity: 1 }
  ];

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const [useWallet, setUseWallet] = useState(false);
  const [showSavedAddresses, setShowSavedAddresses] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const walletBalance = 2070;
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

  // Mock saved addresses
  const savedAddresses = [
    {
      id: '1',
      label: 'Home',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      address: '123 Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      landmark: 'Near City Mall'
    },
    {
      id: '2',
      label: 'Office',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      address: '456 Business Tower, Floor 12, Sector 5',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400070',
      landmark: 'Opposite Metro Station'
    },
    {
      id: '3',
      label: 'Parents House',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      address: '789 Garden View, Lane 3, Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      landmark: 'Behind Garden Restaurant'
    }
  ];

  const selectSavedAddress = (address: typeof savedAddresses[0]) => {
    setShippingInfo({
      ...shippingInfo,
      fullName: address.fullName,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      landmark: address.landmark
    });
    setSelectedAddressId(address.id);
    setShowSavedAddresses(false);
  };

  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.id);
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter(Boolean);

  const subtotal = cartProducts.reduce((sum, item) => sum + (item!.price * item!.quantity), 0);
  const promoDiscount = subtotal * 0.1; // 10% discount applied
  const deliveryFee = 0; // Free delivery
  const total = subtotal - promoDiscount + deliveryFee;
  const walletDeduction = useWallet ? Math.min(walletBalance, total) : 0;
  const finalAmount = total - walletDeduction;
  const cashbackEarned = Math.floor(total * 0.02);

  const handlePlaceOrder = () => {
    // Validate form
    if (currentStep === 1) {
      if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.address) {
        alert('Please fill in all required shipping information');
        return;
      }
      setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      if (paymentMethod === 'card' && (!cardInfo.number || !cardInfo.expiry || !cardInfo.cvv)) {
        alert('Please fill in all card information');
        return;
      }
      // Process order
      navigate('/order-confirmation');
    }
  };

  const steps = [
    { number: 1, title: 'Shipping Information', icon: <Truck className="w-5 h-5" /> },
    { number: 2, title: 'Payment Method', icon: <CreditCard className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/cart" className="flex items-center gap-2 hover:text-gray-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <div className="text-2xl font-bold tracking-tight">AAVAK</div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm">Wallet: ₹{walletBalance.toLocaleString()}</div>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 ${
                currentStep >= step.number 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {step.icon}
                <span className="font-medium">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-8 h-px bg-gray-300 mx-2"></div>
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="border border-gray-200 p-6">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Shipping Information
                  </h2>
                  
                  {/* Select Address Section */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900">Select Address</h3>
                      <button
                        onClick={() => setShowSavedAddresses(!showSavedAddresses)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                      >
                        {showSavedAddresses ? 'Hide addresses' : 'Choose saved address'}
                      </button>
                    </div>
                    
                    {showSavedAddresses && (
                      <div className="space-y-3 mb-4 p-4 bg-gray-50 border border-gray-200 rounded">
                        {savedAddresses.map((address) => (
                          <div
                            key={address.id}
                            onClick={() => selectSavedAddress(address)}
                            className={`p-4 border bg-white cursor-pointer transition-colors rounded ${
                              selectedAddressId === address.id 
                                ? 'border-gray-900 bg-gray-50' 
                                : 'border-gray-200 hover:border-gray-900'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-bold text-gray-900">{address.label}</span>
                                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">
                                    {address.pincode}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-700 font-medium mb-1">
                                  {address.fullName} • {address.phone}
                                </p>
                                <p className="text-sm text-gray-600">{address.address}</p>
                                <p className="text-sm text-gray-600">{address.city}, {address.state}</p>
                                {address.landmark && (
                                  <p className="text-xs text-gray-500 mt-1 italic">
                                    Landmark: {address.landmark}
                                  </p>
                                )}
                              </div>
                              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 border border-blue-200 rounded hover:bg-blue-50 transition-colors">
                                {selectedAddressId === address.id ? 'Selected' : 'Select'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="text-center mb-4">
                      <span className="text-sm text-gray-500">or</span>
                    </div>
                  </div>
                  
                  <h3 className="font-medium text-gray-900 mb-4">Enter New Address</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={shippingInfo.fullName}
                          onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="tel"
                          value={shippingInfo.phone}
                          onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          value={shippingInfo.email}
                          onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          placeholder="Enter email address"
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <div className="relative">
                        <Home className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <textarea
                          value={shippingInfo.address}
                          onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                          rows={3}
                          placeholder="Enter your complete address"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        placeholder="Enter city"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        placeholder="Enter state"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        value={shippingInfo.pincode}
                        onChange={(e) => setShippingInfo({...shippingInfo, pincode: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        placeholder="Enter PIN code"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Landmark (Optional)
                      </label>
                      <input
                        type="text"
                        value={shippingInfo.landmark}
                        onChange={(e) => setShippingInfo({...shippingInfo, landmark: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                        placeholder="Enter landmark"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="border border-gray-200 p-6">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Method
                  </h2>
                  
                  {/* Wallet Option */}
                  <div className="mb-6">
                    <label className="flex items-center gap-3 p-4 border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors">
                      <input
                        type="checkbox"
                        checked={useWallet}
                        onChange={(e) => setUseWallet(e.target.checked)}
                        className="w-4 h-4"
                      />
                      <div className="flex items-center gap-2">
                        <Gift className="w-5 h-5 text-green-600" />
                        <span className="font-medium">Use Aavak Wallet</span>
                        <span className="text-green-600">(₹{walletBalance.toLocaleString()} available)</span>
                      </div>
                    </label>
                    {useWallet && (
                      <div className="mt-2 p-3 bg-green-50 border border-green-200 text-sm text-green-700">
                        ₹{walletDeduction.toLocaleString()} will be deducted from your wallet
                      </div>
                    )}
                  </div>
                  
                  {/* Payment Methods */}
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-3 p-4 border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors">
                        <input
                          type="radio"
                          name="payment"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <CreditCard className="w-5 h-5" />
                        <span className="font-medium">Credit/Debit Card</span>
                      </label>
                      
                      {paymentMethod === 'card' && (
                        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Card Number
                              </label>
                              <input
                                type="text"
                                value={cardInfo.number}
                                onChange={(e) => setCardInfo({...cardInfo, number: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                                placeholder="1234 5678 9012 3456"
                              />
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Expiry Date
                              </label>
                              <input
                                type="text"
                                value={cardInfo.expiry}
                                onChange={(e) => setCardInfo({...cardInfo, expiry: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                                placeholder="MM/YY"
                              />
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                CVV
                              </label>
                              <input
                                type="text"
                                value={cardInfo.cvv}
                                onChange={(e) => setCardInfo({...cardInfo, cvv: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                                placeholder="123"
                              />
                            </div>
                            
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cardholder Name
                              </label>
                              <input
                                type="text"
                                value={cardInfo.name}
                                onChange={(e) => setCardInfo({...cardInfo, name: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 focus:border-gray-900 focus:outline-none"
                                placeholder="Enter cardholder name"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <label className="flex items-center gap-3 p-4 border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors">
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4"
                      />
                      <div className="w-5 h-5 bg-orange-500 rounded"></div>
                      <span className="font-medium">UPI Payment</span>
                    </label>
                    
                    <label className="flex items-center gap-3 p-4 border border-gray-200 cursor-pointer hover:border-gray-900 transition-colors">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4"
                      />
                      <Truck className="w-5 h-5" />
                      <span className="font-medium">Cash on Delivery</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Order Items */}
            <div className="border border-gray-200 p-6">
              <h3 className="font-bold mb-4">Order Items ({cartItems.length})</h3>
              <div className="space-y-3">
                {cartProducts.map((item) => (
                  <div key={item!.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img 
                        src={item!.image} 
                        alt={item!.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium line-clamp-2">{item!.name}</h4>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-gray-600">Qty: {item!.quantity}</span>
                        <span className="text-sm font-medium">₹{(item!.price * item!.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="border border-gray-200 p-6">
              <h3 className="font-bold mb-4">Price Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-green-600">
                  <span>Discount (AAVAK10)</span>
                  <span>-₹{promoDiscount.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-green-600">FREE</span>
                </div>
                
                {useWallet && walletDeduction > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Wallet Deduction</span>
                    <span>-₹{walletDeduction.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total to Pay</span>
                    <span>₹{finalAmount.toLocaleString()}</span>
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
            </div>

            {/* Security Info */}
            <div className="border border-gray-200 p-6">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <Shield className="w-5 h-5" />
                <span className="font-medium">Secure Checkout</span>
              </div>
              <p className="text-sm text-gray-600">
                Your payment information is encrypted and secure. We never store your card details.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={handlePlaceOrder}
                className="w-full bg-gray-900 text-white py-3 text-center font-medium hover:bg-gray-800 transition-colors"
              >
                {currentStep === 1 ? 'Continue to Payment' : `Place Order - ₹${finalAmount.toLocaleString()}`}
              </button>
              
              {currentStep === 2 && (
                <button 
                  onClick={() => setCurrentStep(1)}
                  className="w-full border border-gray-300 py-3 text-center font-medium hover:border-gray-900 transition-colors"
                >
                  Back to Shipping
                </button>
              )}
            </div>
          </div>
        </div>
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

export default CheckoutPage;