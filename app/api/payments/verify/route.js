import Stripe from 'stripe';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/db.js';
import Order from '../../../models/Order.js';
import Cart from '../../../models/Cart.js';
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

    const { 
      provider, 
      paymentIntentId, 
      razorpayPaymentId, 
      razorpayOrderId, 
      razorpaySignature,
      orderData 
    } = await request.json();

    let paymentVerified = false;
    let paymentDetails = {};

    if (provider === 'stripe') {
      // Verify Stripe payment
      const stripe = getStripe();
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        paymentVerified = true;
        paymentDetails = {
          transactionId: paymentIntent.id,
          amount: paymentIntent.amount / 100,
          currency: paymentIntent.currency,
          provider: 'stripe'
        };
      }
    } else if (provider === 'razorpay') {
      // Verify Razorpay payment
      const body = razorpayOrderId + "|" + razorpayPaymentId;
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest("hex");

      if (expectedSignature === razorpaySignature) {
        paymentVerified = true;
        paymentDetails = {
          transactionId: razorpayPaymentId,
          orderId: razorpayOrderId,
          provider: 'razorpay'
        };
      }
    }

    if (!paymentVerified) {
      return NextResponse.json(
        { message: 'Payment verification failed' },
        { status: 400 }
      );
    }

    // Get user's cart
    const cart = await Cart.findOne({ userId: decoded.userId });
    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { message: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Create order with payment details
    const order = await Order.create({
      userId: decoded.userId,
      items: cart.items,
      total: cart.total,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: provider,
      paymentDetails,
      status: 'confirmed',
      paymentStatus: 'completed',
      orderNumber: `ORD-${Date.now()}`,
    });

    // Clear the cart
    cart.items = [];
    cart.total = 0;
    await cart.save();

    return NextResponse.json({
      success: true,
      orderId: order._id,
      orderNumber: order.orderNumber,
      message: 'Payment successful and order created'
    });

  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { message: 'Error verifying payment', error: error.message },
      { status: 500 }
    );
  }
}
