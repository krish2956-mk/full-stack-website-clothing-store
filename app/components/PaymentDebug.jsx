"use client";

import { useState } from 'react';

const PaymentDebug = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testPaymentAPI = async () => {
    setLoading(true);
    setResult('');
    
    try {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      
      console.log('Token exists:', !!token);
      console.log('User exists:', !!user);
      
      if (!token) {
        setResult('❌ No authentication token found. Please login first.');
        setLoading(false);
        return;
      }

      // Test payment intent creation
      const response = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: 100,
          currency: 'INR',
          paymentMethod: 'stripe',
          orderDetails: { test: true }
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult(`✅ Payment API working! Response: ${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`❌ Payment API error: ${JSON.stringify(data, null, 2)}`);
      }
      
    } catch (error) {
      setResult(`❌ Network error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Payment API Debug Tool</h3>
      
      <button
        onClick={testPaymentAPI}
        disabled={loading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Testing...' : 'Test Payment API'}
      </button>
      
      {result && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <pre className="text-xs whitespace-pre-wrap break-words">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};

export default PaymentDebug;
