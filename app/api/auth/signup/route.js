import { connectDB } from '../../../../lib/db.js';
import User from '../../../models/User.js';
import jwt from 'jsonwebtoken';
import { registerSchema, validateRequest } from '../../../../lib/validation.js';
import { rateLimit, createErrorResponse, createSuccessResponse, asyncHandler } from '../../../../lib/middleware.js';
import crypto from 'crypto';

export const POST = asyncHandler(async (request) => {
  // Rate limiting - stricter for signup
  const rateLimitResult = rateLimit(60 * 60 * 1000, 5)(request); // 5 signups per hour
  if (!rateLimitResult.isAllowed) {
    return createErrorResponse(rateLimitResult.error, 429);
  }

  // Validate input
  const validation = await validateRequest(registerSchema)(request);
  if (!validation.isValid) {
    return createErrorResponse('Validation failed', 400, validation.errors);
  }

  const { name, email, password } = validation.data;

  // Connect to database
  await connectDB();

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return createErrorResponse('Email already registered', 409);
  }

  // Generate email verification token
  const emailVerificationToken = crypto.randomBytes(32).toString('hex');

  // Create new user (password will be hashed by pre-save middleware)
  const user = await User.create({
    name,
    email,
    password,
    role: 'user',
    emailVerificationToken,
    isEmailVerified: false
  });

  // Create token
  const token = jwt.sign(
    { 
      userId: user._id,
      email: user.email,
      role: user.role 
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  // TODO: Send verification email (implement email service)
  // await sendVerificationEmail(user.email, emailVerificationToken);

  // Return success response (exclude sensitive data)
  return createSuccessResponse({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      loyaltyPoints: user.loyaltyPoints,
      totalSpent: user.totalSpent,
      createdAt: user.createdAt
    }
  }, 'Account created successfully. Please check your email for verification.', 201);
});

// Handle OPTIONS for CORS
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
} 