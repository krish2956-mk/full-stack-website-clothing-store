"use client";

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext.js';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function OrderConfirmationPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear the cart when the order is confirmed
    clearCart();
  }, [clearCart]);

  if (!user) {
    router.push('/');
    return null;
  }

  const handleViewOrders = () => {
    router.push('/orders');
  };

  const handleContinueShopping = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your purchase. We'll send you a confirmation email with your order details shortly.
          </p>
          <div className="space-y-4">
            <button
              onClick={handleViewOrders}
              className="w-full sm:w-auto px-6 py-3 bg-[#FFD700] text-gray-900 font-medium rounded-lg hover:bg-[#FFD700]/90 transition-colors"
            >
              View Orders
            </button>
            <button
              onClick={handleContinueShopping}
              className="w-full sm:w-auto px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors ml-0 sm:ml-4"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 