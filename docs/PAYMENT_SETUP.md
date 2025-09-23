# Payment Gateway Setup Guide

This guide will help you configure payment gateways for your clothing store.

## Environment Variables

Add these environment variables to your `.env.local` file:

```bash
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_test_your_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_secret_here
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id_here
```

## Stripe Setup

1. **Create a Stripe Account:**
   - Go to [stripe.com](https://stripe.com) and create an account
   - Navigate to the Dashboard

2. **Get API Keys:**
   - Go to Developers > API keys
   - Copy the Publishable key and Secret key
   - Use test keys for development (they start with `pk_test_` and `sk_test_`)

3. **Configure Webhooks (Optional):**
   - Go to Developers > Webhooks
   - Add endpoint: `https://yourdomain.com/api/payments/stripe-webhook`
   - Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`

## Razorpay Setup

1. **Create a Razorpay Account:**
   - Go to [razorpay.com](https://razorpay.com) and create an account
   - Complete the verification process

2. **Get API Keys:**
   - Go to Settings > API Keys
   - Generate new API keys
   - Copy the Key ID and Key Secret
   - Use test mode for development

3. **Configure Webhooks (Optional):**
   - Go to Settings > Webhooks
   - Add endpoint: `https://yourdomain.com/api/payments/razorpay-webhook`
   - Select events: `payment.captured`, `payment.failed`

## Testing Payment Methods

### Test Cards for Stripe:
- **Visa:** 4242424242424242
- **Visa (debit):** 4000056655665556
- **Mastercard:** 5555555555554444
- **American Express:** 378282246310005
- **Declined:** 4000000000000002

### Test UPI for Razorpay:
- **Success:** Use UPI ID `success@razorpay`
- **Failure:** Use UPI ID `failure@razorpay`

## Security Considerations

1. **Never expose secret keys** in client-side code
2. **Use environment variables** for all sensitive data
3. **Validate payments** on the server side
4. **Implement proper error handling** for failed payments
5. **Use HTTPS** in production

## Payment Flow

1. User selects payment method
2. Frontend creates payment intent via API
3. User completes payment with gateway
4. Payment is verified on backend
5. Order is created and cart is cleared
6. User receives confirmation

## Features Implemented

- ✅ Multiple payment methods (Stripe, Razorpay, COD)
- ✅ Secure payment processing
- ✅ Payment verification
- ✅ Order tracking with payment details
- ✅ Responsive payment UI
- ✅ Error handling and retries
- ✅ Payment method selection
- ✅ Real-time payment status

## Support

For payment gateway specific issues:
- **Stripe:** [stripe.com/docs](https://stripe.com/docs)
- **Razorpay:** [razorpay.com/docs](https://razorpay.com/docs)

For implementation questions, check the code comments in:
- `/app/api/payments/` - Backend payment processing
- `/app/components/Payment*` - Frontend payment components
