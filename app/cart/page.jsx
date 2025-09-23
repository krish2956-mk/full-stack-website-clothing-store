"use client";

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext.js';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, shippingAddress, updateShippingAddress } = useCart();
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [formData, setFormData] = useState(shippingAddress);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitAddress = (e) => {
    e.preventDefault();
    updateShippingAddress(formData);
    setShowAddressForm(false);
  };

  const handleCheckout = () => {
    if (!user) {
      // If user is not logged in, redirect to login
      router.push('/');
      return;
    }
    router.push('/checkout');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add some items to your cart to proceed with checkout.</p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-[#FFD700] text-gray-900 font-medium rounded-lg hover:bg-[#FFD700]/90 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.map((item) => (
              <motion.div
                key={`${item.id}-${item.size}-${item.color}`}
                variants={itemVariants}
                className="flex items-center gap-4 py-4 border-b"
              >
                {/* Product Image */}
                <div className="w-24 h-24 relative flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-grow">
                  <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <p className="text-gray-900 font-semibold">{item.discountPrice}</p>
                    <p className="text-gray-500 line-through text-sm">{item.price}</p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id, item.size, item.color)}
                  className="text-gray-500 hover:text-red-500"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary and Shipping Address */}
          <div className="lg:col-span-1 space-y-6">
            {/* Shipping Address */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
                <button
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="text-sm text-[#FFD700] hover:text-[#FFD700]/80"
                >
                  {showAddressForm ? 'Cancel' : 'Edit'}
                </button>
              </div>

              {showAddressForm ? (
                <form onSubmit={handleSubmitAddress} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="2"
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">PIN Code</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#FFD700] focus:border-[#FFD700]"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-[#FFD700] text-gray-900 font-semibold rounded-md hover:bg-[#FFD700]/90 transition-colors"
                  >
                    Save Address
                  </button>
                </form>
              ) : (
                <div className="space-y-2">
                  {shippingAddress.fullName ? (
                    <>
                      <p className="font-medium">{shippingAddress.fullName}</p>
                      <p className="text-sm text-gray-600">{shippingAddress.address}</p>
                      <p className="text-sm text-gray-600">
                        {shippingAddress.city}, {shippingAddress.state} {shippingAddress.pincode}
                      </p>
                      <p className="text-sm text-gray-600">{shippingAddress.phone}</p>
                    </>
                  ) : (
                    <p className="text-gray-500 text-sm">No shipping address added yet</p>
                  )}
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-medium">₹{getCartTotal()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900 font-medium">Free</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-semibold">Total</span>
                    <span className="text-gray-900 font-semibold">₹{getCartTotal()}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all duration-200 ${
                    !user || !shippingAddress.fullName
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-[#FFD700] hover:bg-[#FFD700]/90 text-gray-900'
                  }`}
                  disabled={!user || !shippingAddress.fullName}
                >
                  {!user ? 'Login to Checkout' : !shippingAddress.fullName ? 'Add Shipping Address' : 'Proceed to Checkout'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 