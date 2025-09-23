"use client";

import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';

// Load Stripe outside of component to avoid recreation
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const StripePayment = ({ amount, orderData, onSuccess, onError }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [stripe, setStripe] = useState(null);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    const initializeStripe = async () => {
      const stripeInstance = await stripePromise;
      setStripe(stripeInstance);
    };
    initializeStripe();
  }, []);

  const createPaymentIntent = async () => {
    try {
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
          paymentMethod: 'stripe',
          orderDetails: orderData
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create payment intent');
      }

      setClientSecret(data.clientSecret);
      return data;
    } catch (error) {
      console.error('Payment intent creation failed:', error);
      onError(error.message);
      throw error;
    }
  };

  const handlePayment = async () => {
    if (!stripe || !clientSecret) {
      const paymentData = await createPaymentIntent();
      if (!paymentData.clientSecret) return;
    }

    setIsLoading(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret || await createPaymentIntent().then(d => d.clientSecret), {
        payment_method: {
          card: {
            // This would typically use Stripe Elements for card input
            // For demo purposes, we'll use a test card
            number: '4242424242424242',
            exp_month: 12,
            exp_year: 2025,
            cvc: '123',
          },
          billing_details: {
            name: orderData.shippingAddress.fullName,
            email: orderData.userEmail,
          },
        }
      });

      if (error) {
        onError(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        // Verify payment on backend
        const token = localStorage.getItem('token');
        const verifyResponse = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            provider: 'stripe',
            paymentIntentId: paymentIntent.id,
            orderData
          }),
        });

        const verifyData = await verifyResponse.json();
        
        if (verifyResponse.ok && verifyData.success) {
          onSuccess({
            orderId: verifyData.orderId,
            orderNumber: verifyData.orderNumber,
            transactionId: paymentIntent.id
          });
        } else {
          onError(verifyData.message || 'Payment verification failed');
        }
      }
    } catch (error) {
      onError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Credit/Debit Card</h3>
          <p className="text-sm text-gray-600">Secure payment powered by Stripe</p>
        </div>
      </div>

      {/* Card Form Placeholder */}
      <div className="space-y-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
          <p className="text-center text-gray-600 text-sm">
            🔒 Secure Card Input Form
          </p>
          <p className="text-center text-xs text-gray-500 mt-2">
            In production, this would be replaced with Stripe Elements for secure card input
          </p>
        </div>
      </div>

      {/* Security Features */}
      <div className="bg-green-50 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2 mb-2">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium text-green-800">Secure Payment</span>
        </div>
        <ul className="text-xs text-green-700 space-y-1">
          <li>• 256-bit SSL encryption</li>
          <li>• PCI DSS compliant</li>
          <li>• No card details stored</li>
        </ul>
      </div>

      {/* Payment Button */}
      <button
        onClick={handlePayment}
        disabled={!stripe || isLoading}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
          isLoading || !stripe
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing Payment...
          </span>
        ) : (
          `Pay ₹${amount.toLocaleString()}`
        )}
      </button>

      <p className="text-xs text-gray-500 text-center mt-3">
        Your payment information is secure and encrypted
      </p>
    </div>
  );
};

export default StripePayment;
