"use client";

import { useAuth } from '../context/AuthContext.js';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';

export default function OrdersPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [orders] = useState([
    {
      id: 'ORD001',
      date: '2024-03-30',
      status: 'Delivered',
      items: [
        {
          id: 1,
          name: 'Relaxed Fit Printed T-shirt',
          price: '₹799',
          discountPrice: '₹599',
          image: '/images/Screenshot 2025-03-29 172927.png',
          size: 'M',
          color: 'Black',
          quantity: 2
        }
      ],
      total: '₹1198',
      shippingAddress: {
        fullName: 'John Doe',
        address: '123 Main St',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        phone: '1234567890'
      }
    }
  ]);

  if (!user) {
    router.push('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-[#FFD700] text-gray-900 font-medium rounded-lg hover:bg-[#FFD700]/90 transition-colors"
          >
            Continue Shopping
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">No orders yet</h2>
            <p className="text-gray-600 mb-8">Start shopping to see your orders here.</p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-[#FFD700] text-gray-900 font-medium rounded-lg hover:bg-[#FFD700]/90 transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="border rounded-lg overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Order #{order.id}</p>
                    <p className="text-sm text-gray-600">Placed on {order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">Total: {order.total}</p>
                    <p className="text-sm text-green-600">{order.status}</p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="px-6 py-4">
                  <div className="space-y-4">
                    {order.items.map((item) => (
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
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-gray-50 px-6 py-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Shipping Address</h3>
                  <div className="text-sm text-gray-600">
                    <p>{order.shippingAddress.fullName}</p>
                    <p>{order.shippingAddress.address}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                    </p>
                    <p>{order.shippingAddress.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 