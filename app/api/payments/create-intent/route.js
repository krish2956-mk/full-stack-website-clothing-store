import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/db.js';
import jwt from 'jsonwebtoken';

// Initialize payment providers conditionally
const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY not configured');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay credentials not configured');
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

export async function POST(request) {
  try {
    await connectDB();
    
    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Authentication required' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    let decoded;
    
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    const { amount, currency = 'INR', paymentMethod, orderDetails } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { message: 'Invalid amount' },
        { status: 400 }
      );
    }

    let paymentIntent;

    switch (paymentMethod) {
      case 'stripe':
        // Create Stripe Payment Intent
        const stripe = getStripe();
        paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(amount * 100), // Convert to paise/cents
          currency: currency.toLowerCase(),
          metadata: {
            userId: decoded.userId,
            orderDetails: JSON.stringify(orderDetails)
          },
          automatic_payment_methods: {
            enabled: true,
          },
        });

        return NextResponse.json({
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
          provider: 'stripe'
        });

      case 'razorpay':
        // Create Razorpay Order
        const razorpay = getRazorpay();
        const razorpayOrder = await razorpay.orders.create({
          amount: Math.round(amount * 100), // Convert to paise
          currency: currency.toUpperCase(),
          receipt: `order_${Date.now()}`,
          notes: {
            userId: decoded.userId,
            orderDetails: JSON.stringify(orderDetails)
          }
        });

        return NextResponse.json({
          orderId: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          provider: 'razorpay'
        });

      default:
        return NextResponse.json(
          { message: 'Unsupported payment method' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Payment intent creation error:', error);
    return NextResponse.json(
      { message: 'Error creating payment intent', error: error.message },
      { status: 500 }
    );
  }
}
