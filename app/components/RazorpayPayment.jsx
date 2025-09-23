"use client";

import { useState, useEffect } from 'react';

const RazorpayPayment = ({ amount, orderData, onSuccess, onError }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => onError('Failed to load Razorpay');
    document.body.appendChild(script);

    return () => {
      // Cleanup
      const existingScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, [onError]);

  const handlePayment = async () => {
    if (!razorpayLoaded || !window.Razorpay) {
      onError('Razorpay not loaded');
      return;
    }

    setIsLoading(true);

    try {
      // Create Razorpay order
      const token = localStorage.getItem('token');
      const response = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount,
          currency: 'INR',
          paymentMethod: 'razorpay',
          orderDetails: orderData
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create payment order');
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: 'Golden Thread',
        description: 'Fashion Store Purchase',
        order_id: data.orderId,
        handler: async function (response) {
          try {
            // Verify payment
            const token = localStorage.getItem('token');
            const verifyResponse = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                provider: 'razorpay',
                razorpayPaymentId: response.razorpay_payment_id,
                razorpayOrderId: response.razorpay_order_id,
                razorpaySignature: response.razorpay_signature,
                orderData
              }),
            });

            const verifyData = await verifyResponse.json();
            
            if (verifyResponse.ok && verifyData.success) {
              onSuccess({
                orderId: verifyData.orderId,
                orderNumber: verifyData.orderNumber,
                transactionId: response.razorpay_payment_id
              });
            } else {
              onError(verifyData.message || 'Payment verification failed');
            }
          } catch (error) {
            onError('Payment verification failed');
          }
        },
        prefill: {
          name: orderData.shippingAddress.fullName,
          email: orderData.userEmail,
          contact: orderData.shippingAddress.phone || ''
        },
        notes: {
          address: `${orderData.shippingAddress.address}, ${orderData.shippingAddress.city}`
        },
        theme: {
          color: '#FFD700'
        },
        modal: {
          ondismiss: function() {
            setIsLoading(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (error) {
      onError(error.message);
      setIsLoading(false);
    }
  };

  const paymentMethods = [
    { name: 'UPI', icon: '📱' },
    { name: 'Google Pay', icon: '🟢' },
    { name: 'PhonePe', icon: '🟣' },
    { name: 'Paytm', icon: '🔵' },
    { name: 'Net Banking', icon: '🏦' },
    { name: 'Cards', icon: '💳' }
  ];

  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">UPI & Digital Wallets</h3>
          <p className="text-sm text-gray-600">Pay with UPI, wallets, or net banking</p>
        </div>
      </div>

      {/* Payment Methods Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {paymentMethods.map((method, index) => (
          <div key={index} className="flex flex-col items-center p-3 bg-gray-50 rounded-lg border">
            <span className="text-2xl mb-1">{method.icon}</span>
            <span className="text-xs font-medium text-gray-700">{method.name}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2 mb-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-sm font-medium text-blue-800">Instant Payment</span>
        </div>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Instant confirmation</li>
          <li>• No additional charges</li>
          <li>• Secure & encrypted</li>
        </ul>
      </div>

      {/* UPI Instructions */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-2">How to pay with UPI:</h4>
        <ol className="text-xs text-gray-600 space-y-1">
          <li>1. Click "Pay Now" to open payment options</li>
          <li>2. Select UPI or your preferred wallet</li>
          <li>3. Enter UPI ID or scan QR code</li>
          <li>4. Confirm payment in your UPI app</li>
        </ol>
      </div>

      {/* Payment Button */}
      <button
        onClick={handlePayment}
        disabled={!razorpayLoaded || isLoading}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
          isLoading || !razorpayLoaded
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Opening Payment...
          </span>
        ) : (
          `Pay ₹${amount.toLocaleString()}`
        )}
      </button>

      <p className="text-xs text-gray-500 text-center mt-3">
        Powered by Razorpay • Secure & Fast
      </p>
    </div>
  );
};

export default RazorpayPayment;
