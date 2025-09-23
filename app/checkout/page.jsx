"use client";

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext.js';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import PaymentProcessor from '../components/PaymentProcessor';

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, getCartTotal, shippingAddress } = useCart();
  const { user } = useAuth();
  const [showPayment, setShowPayment] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  if (!user) {
    router.push('/');
    return null;
  }

  if (cartItems.length === 0) {
    router.push('/cart');
    return null;
  }

  const handleProceedToPayment = () => {
    if (!shippingAddress.fullName) {
      alert('Please add a shipping address to proceed');
      return;
    }
    setShowPayment(true);
  };

  const handlePaymentSuccess = (result) => {
    setOrderSuccess(result);
    // Redirect to order confirmation after a short delay
    setTimeout(() => {
      router.push(`/order-confirmation?orderId=${result.orderId}`);
    }, 2000);
  };

  const handlePaymentError = (error) => {
    alert(`Payment failed: ${error}`);
    setShowPayment(false);
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
  };

  const orderData = {
    shippingAddress,
    userEmail: user.email,
    items: cartItems
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-4">
                  <div className="w-20 h-20 relative flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                    <p className="text-xs text-gray-500">
                      Size: {item.size} | Color: {item.color}
                    </p>
                    <p className="text-sm font-medium text-gray-900 mt-1">
                      {item.discountPrice} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-medium">₹{getCartTotal()}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{getCartTotal()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping & Payment */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping & Payment</h2>
            
            {/* Shipping Address */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Address</h3>
              {shippingAddress.fullName ? (
                <div className="space-y-2">
                  <p className="font-medium">{shippingAddress.fullName}</p>
                  <p className="text-gray-600">{shippingAddress.address}</p>
                  <p className="text-gray-600">
                    {shippingAddress.city}, {shippingAddress.state} {shippingAddress.pincode}
                  </p>
                  <p className="text-gray-600">{shippingAddress.phone}</p>
                </div>
              ) : (
                <p className="text-gray-500">No shipping address provided</p>
              )}
            </div>

            {/* Payment Section */}
            {!showPayment && !orderSuccess ? (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Ready to Checkout?</h3>
                  <p className="text-gray-600 mb-4">
                    Review your order and proceed to secure payment
                  </p>
                  <button
                    onClick={handleProceedToPayment}
                    disabled={!shippingAddress.fullName}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                      !shippingAddress.fullName
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-[#FFD700] text-gray-900 hover:bg-[#FFD700]/90 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    Proceed to Payment
                  </button>
                  {!shippingAddress.fullName && (
                    <p className="mt-2 text-sm text-red-600">
                      Please add a shipping address to proceed with checkout
                    </p>
                  )}
                </div>
              </div>
            ) : orderSuccess ? (
              <div className="bg-green-50 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-green-900 mb-2">Order Placed Successfully!</h3>
                <p className="text-green-700 mb-4">
                  Order #{orderSuccess.orderNumber}
                </p>
                <p className="text-sm text-green-600">
                  Redirecting to order confirmation...
                </p>
              </div>
            ) : (
              <PaymentProcessor
                amount={getCartTotal()}
                orderData={orderData}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
                onCancel={handlePaymentCancel}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 