import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/db.js';
import Order from '../../models/Order.js';
import Cart from '../../models/Cart.js';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';

// Get user orders
export async function GET(request) {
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

    const orders = await Order.find({ userId: decoded.userId }).sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error fetching orders', error: error.message },
      { status: 500 }
    );
  }
}

// Create new order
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

    const { shippingAddress, paymentMethod } = await request.json();

    // Get user's cart
    const cart = await Cart.findOne({ userId: decoded.userId });
    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { message: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Create new order
    const order = await Order.create({
      userId: decoded.userId,
      items: cart.items,
      total: cart.total,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      paymentStatus: 'pending',
    });

    // Clear the cart
    cart.items = [];
    cart.total = 0;
    await cart.save();

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error creating order', error: error.message },
      { status: 500 }
    );
  }
}

// Update order status (admin only)
export async function PUT(request) {
  try {
    await dbConnect();
    const token = await getToken({ req: request });
    
    if (!token) {
      return NextResponse.json(
        { message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { orderId, status, paymentStatus } = await request.json();

    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json(
        { message: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if user is admin
    const user = await User.findById(token.id);
    if (user.role !== 'admin') {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 403 }
      );
    }

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error updating order', error: error.message },
      { status: 500 }
    );
  }
} 