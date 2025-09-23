"use client";

const PaymentStatus = ({ paymentStatus, paymentMethod, paymentDetails }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'refunded':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'pending':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'failed':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      case 'refunded':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'stripe':
        return '💳';
      case 'razorpay':
        return '📱';
      case 'cod':
        return '💵';
      default:
        return '💰';
    }
  };

  const getMethodName = (method) => {
    switch (method) {
      case 'stripe':
        return 'Credit/Debit Card';
      case 'razorpay':
        return 'UPI/Digital Wallet';
      case 'cod':
        return 'Cash on Delivery';
      default:
        return method;
    }
  };

  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-gray-900">Payment Information</h4>
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(paymentStatus)}`}>
          {getStatusIcon(paymentStatus)}
          <span className="ml-1 capitalize">{paymentStatus}</span>
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Method:</span>
          <span className="flex items-center text-gray-900">
            <span className="mr-1">{getMethodIcon(paymentMethod)}</span>
            {getMethodName(paymentMethod)}
          </span>
        </div>

        {paymentDetails?.transactionId && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Transaction ID:</span>
            <span className="text-gray-900 font-mono text-xs">
              {paymentDetails.transactionId}
            </span>
          </div>
        )}

        {paymentDetails?.provider && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Provider:</span>
            <span className="text-gray-900 capitalize">
              {paymentDetails.provider}
            </span>
          </div>
        )}

        {paymentDetails?.paymentDate && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Payment Date:</span>
            <span className="text-gray-900">
              {new Date(paymentDetails.paymentDate).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>

      {paymentStatus === 'pending' && paymentMethod === 'cod' && (
        <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
          <p className="text-xs text-yellow-700">
            💡 Payment will be collected when your order is delivered
          </p>
        </div>
      )}

      {paymentStatus === 'failed' && (
        <div className="mt-3 p-2 bg-red-50 rounded-lg">
          <p className="text-xs text-red-700">
            ❌ Payment failed. Please try placing a new order or contact support.
          </p>
        </div>
      )}

      {paymentStatus === 'completed' && (
        <div className="mt-3 p-2 bg-green-50 rounded-lg">
          <p className="text-xs text-green-700">
            ✅ Payment successful. Your order is being processed.
          </p>
        </div>
      )}
    </div>
  );
};

export default PaymentStatus;
