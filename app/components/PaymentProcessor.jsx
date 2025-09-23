"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PaymentMethodSelector from './PaymentMethodSelector';
import StripePayment from './StripePayment';
import RazorpayPayment from './RazorpayPayment';

const PaymentProcessor = ({ amount, orderData, onSuccess, onError, onCancel }) => {
  const [selectedMethod, setSelectedMethod] = useState('stripe');
  const [step, setStep] = useState('selection'); // 'selection' | 'processing'
  const [processing, setProcessing] = useState(false);

  const handleMethodSelection = (method) => {
    setSelectedMethod(method);
  };

  const handleProceedToPayment = () => {
    if (selectedMethod === 'cod') {
      // Handle COD immediately
      handleCODOrder();
    } else {
      setStep('processing');
    }
  };

  const handleCODOrder = async () => {
    setProcessing(true);
    try {
      // Create COD order directly
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...orderData,
          paymentMethod: 'cod',
          paymentStatus: 'pending'
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        onSuccess({
          orderId: data._id,
          orderNumber: `ORD-${Date.now()}`,
          paymentMethod: 'cod'
        });
      } else {
        onError(data.message || 'Failed to create COD order');
      }
    } catch (error) {
      onError('Failed to process COD order');
    } finally {
      setProcessing(false);
    }
  };

  const handlePaymentSuccess = (result) => {
    onSuccess(result);
  };

  const handlePaymentError = (error) => {
    onError(error);
    setStep('selection'); // Go back to method selection
  };

  const handleBackToSelection = () => {
    setStep('selection');
  };

  const codFee = selectedMethod === 'cod' ? 40 : 0;
  const totalAmount = amount + codFee;

  return (
    <div className="max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {step === 'selection' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <PaymentMethodSelector 
              onPaymentMethodChange={handleMethodSelection}
              selectedMethod={selectedMethod}
            />

            {/* Order Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Order Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">₹{amount.toLocaleString()}</span>
                </div>
                {codFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">COD Handling Fee</span>
                    <span className="text-gray-900">₹{codFee}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-medium">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={onCancel}
                className="flex-1 py-3 px-4 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleProceedToPayment}
                disabled={processing}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  processing
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-[#FFD700] text-gray-900 hover:bg-[#FFD700]/90 shadow-lg hover:shadow-xl'
                }`}
              >
                {processing ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  selectedMethod === 'cod' ? 'Place COD Order' : 'Proceed to Payment'
                )}
              </button>
            </div>
          </motion.div>
        )}

        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Back Button */}
            <button
              onClick={handleBackToSelection}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to payment methods
            </button>

            {/* Payment Component */}
            {selectedMethod === 'stripe' && (
              <StripePayment
                amount={totalAmount}
                orderData={orderData}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            )}

            {selectedMethod === 'razorpay' && (
              <RazorpayPayment
                amount={totalAmount}
                orderData={orderData}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentProcessor;
