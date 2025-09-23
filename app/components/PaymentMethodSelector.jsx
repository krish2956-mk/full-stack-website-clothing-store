"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

const PaymentMethodSelector = ({ onPaymentMethodChange, selectedMethod }) => {
  const [selectedOption, setSelectedOption] = useState(selectedMethod || 'stripe');

  const paymentMethods = [
    {
      id: 'stripe',
      name: 'Credit/Debit Card',
      description: 'Pay securely with your card',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
          <line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="2"/>
          <line x1="6" y1="15" x2="8" y2="15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      badges: ['Visa', 'Mastercard', 'AmEx'],
      processing: 'Instant'
    },
    {
      id: 'razorpay',
      name: 'UPI & Digital Wallets',
      description: 'Pay with UPI, GPay, PhonePe, Paytm',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      badges: ['UPI', 'GPay', 'PhonePe'],
      processing: 'Instant'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
          <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      badges: ['No fees'],
      processing: 'On delivery'
    }
  ];

  const handleMethodChange = (methodId) => {
    setSelectedOption(methodId);
    onPaymentMethodChange(methodId);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Payment Method</h3>
      
      {paymentMethods.map((method) => (
        <motion.div
          key={method.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
            selectedOption === method.id
              ? 'border-[#FFD700] bg-[#FFD700]/5 shadow-md'
              : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
          }`}
          onClick={() => handleMethodChange(method.id)}
        >
          <div className="flex items-start space-x-4">
            <div className={`flex-shrink-0 rounded-lg p-2 ${
              selectedOption === method.id ? 'bg-[#FFD700]/20 text-[#FFD700]' : 'bg-gray-100 text-gray-600'
            }`}>
              {method.icon}
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{method.name}</h4>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
                
                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                  selectedOption === method.id
                    ? 'border-[#FFD700] bg-[#FFD700]'
                    : 'border-gray-300'
                }`}>
                  {selectedOption === method.id && (
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  )}
                </div>
              </div>
              
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {method.badges.map((badge, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-gray-500">
                  {method.processing}
                </span>
              </div>
            </div>
          </div>
          
          {selectedOption === method.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 pt-4 border-t border-gray-200"
            >
              {method.id === 'stripe' && (
                <div className="text-sm text-gray-600">
                  <p>• Secure SSL encryption</p>
                  <p>• No additional fees</p>
                  <p>• Instant confirmation</p>
                </div>
              )}
              {method.id === 'razorpay' && (
                <div className="text-sm text-gray-600">
                  <p>• UPI ID or scan QR code</p>
                  <p>• Support for all major wallets</p>
                  <p>• Instant payment confirmation</p>
                </div>
              )}
              {method.id === 'cod' && (
                <div className="text-sm text-gray-600">
                  <p>• Pay in cash to delivery agent</p>
                  <p>• Available in most locations</p>
                  <p>• Additional ₹40 handling fee</p>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default PaymentMethodSelector;
