import { connectDB } from '../../../../lib/db.js';
import User from '../../../models/User.js';
import jwt from 'jsonwebtoken';
import { loginSchema, validateRequest } from '../../../../lib/validation.js';
import { rateLimit, createErrorResponse, createSuccessResponse, asyncHandler } from '../../../../lib/middleware.js';

export const POST = asyncHandler(async (request) => {
  // Rate limiting
  const rateLimitResult = rateLimit(15 * 60 * 1000, 10)(request); // 10 requests per 15 minutes
  if (!rateLimitResult.isAllowed) {
    return createErrorResponse(rateLimitResult.error, 429);
  }

  // Validate input
  const validation = await validateRequest(loginSchema)(request);
  if (!validation.isValid) {
    return createErrorResponse('Validation failed', 400, validation.errors);
  }

  const { email, password } = validation.data;

  // Connect to database
  await connectDB();

  // Find user by email and include password for comparison
  const user = await User.findOne({ email }).select('+password +loginAttempts +lockUntil');
  
  if (!user) {
    return createErrorResponse('Invalid credentials', 401);
  }

  // Check if account is locked
  if (user.isLocked) {
    return createErrorResponse('Account temporarily locked due to too many failed login attempts', 423);
  }

  // Check if account is active
  if (!user.isActive) {
    return createErrorResponse('Account has been deactivated', 403);
  }

  // Check password using the model method
  const isMatch = await user.comparePassword(password);
  
  if (!isMatch) {
    // Increment login attempts
    await user.incLoginAttempts();
    return createErrorResponse('Invalid credentials', 401);
  }

  // Reset login attempts on successful login
  if (user.loginAttempts > 0) {
    await user.resetLoginAttempts();
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Create token with more payload
  const token = jwt.sign(
    { 
      userId: user._id,
      email: user.email,
      role: user.role 
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Return success response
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
      lastLogin: user.lastLogin
    }
  }, 'Login successful');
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