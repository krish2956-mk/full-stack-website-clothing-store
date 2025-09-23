const mongoose = require('mongoose');
require('dotenv').config();

// Define User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    maxlength: [50, 'Name cannot be more than 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    select: false,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  }
});

// Define Order Schema
const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    image: String,
  }],
  total: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

async function createTestOrder() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // First, let's get a user ID from the users collection
    const user = await User.findOne({ email: 'user@example.com' });

    if (!user) {
      console.error('No user found! Please run the seed script first.');
      process.exit(1);
    }

    // Create a test order
    const testOrder = await Order.create({
      userId: user._id,
      items: [
        {
          productId: new mongoose.Types.ObjectId(),
          name: "Test Product 1",
          price: 1999,
          quantity: 2,
          image: "/womenpic/im1.png"
        },
        {
          productId: new mongoose.Types.ObjectId(),
          name: "Test Product 2",
          price: 2999,
          quantity: 1,
          image: "/womenpic/im2.png"
        }
      ],
      total: 6997,
      status: 'pending',
      shippingAddress: {
        street: "123 Test Street",
        city: "Test City",
        state: "Test State",
        zipCode: "12345",
        country: "Test Country"
      },
      paymentMethod: "Credit Card",
      paymentStatus: "pending"
    });

    console.log('Test order created successfully:', testOrder);
    process.exit(0);
  } catch (error) {
    console.error('Error creating test order:', error);
    process.exit(1);
  }
}

createTestOrder(); 