import { NextResponse } from 'next/server';
import dbConnect from '../../utils/db.js';
import Cart from '../../models/Cart.js';
import { getToken } from 'next-auth/jwt';

// Get cart
export async function GET(request) {
  try {
    await dbConnect();
    const token = await getToken({ req: request });
    
    if (!token) {
      return NextResponse.json(
        { message: 'Authentication required' },
        { status: 401 }
      );
    }

    const cart = await Cart.findOne({ userId: token.id }).populate('items.productId');
    return NextResponse.json(cart || { items: [], total: 0 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Error fetching cart', error: error.message },
      { status: 500 }
    );
  }
}

// Add to cart
export async function POST(request) {
  try {
    await dbConnect();
    const token = await getToken({ req: request });
    
    if (!token) {
      return NextResponse.json(
        { message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { productId, name, price, quantity, image } = await request.json();

    let cart = await Cart.findOne({ userId: token.id });

    if (!cart) {
      cart = await Cart.create({
        userId: token.id,
        items: [],
        total: 0,
      });
    }

    // Check if item already exists in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name,
        price,
        quantity,
        image,
      });
    }

    // Update total
    cart.total = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    await cart.save();

    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error adding to cart', error: error.message },
      { status: 500 }
    );
  }
}

// Update cart item quantity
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

    const { productId, quantity } = await request.json();

    const cart = await Cart.findOne({ userId: token.id });
    if (!cart) {
      return NextResponse.json(
        { message: 'Cart not found' },
        { status: 404 }
      );
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return NextResponse.json(
        { message: 'Item not found in cart' },
        { status: 404 }
      );
    }

    item.quantity = quantity;
    cart.total = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    await cart.save();

    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error updating cart', error: error.message },
      { status: 500 }
    );
  }
}

// Remove from cart
export async function DELETE(request) {
  try {
    await dbConnect();
    const token = await getToken({ req: request });
    
    if (!token) {
      return NextResponse.json(
        { message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { productId } = await request.json();

    const cart = await Cart.findOne({ userId: token.id });
    if (!cart) {
      return NextResponse.json(
        { message: 'Cart not found' },
        { status: 404 }
      );
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    cart.total = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    await cart.save();

    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error removing from cart', error: error.message },
      { status: 500 }
    );
  }
} 