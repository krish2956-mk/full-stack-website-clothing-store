import jwt from 'jsonwebtoken';
import { connectDB } from './db.js';
import User from '../app/models/User.js';

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map();

// Authentication middleware
export async function authenticateToken(request) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return {
        isAuthenticated: false,
        error: 'Access token required',
        user: null
      };
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const dbConnection = await connectDB();
    if (!dbConnection) {
      return {
        isAuthenticated: false,
        error: 'Database connection not available',
        user: null
      };
    }
    
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return {
        isAuthenticated: false,
        error: 'User not found',
        user: null
      };
    }

    return {
      isAuthenticated: true,
      error: null,
      user: user
    };
  } catch (error) {
    return {
      isAuthenticated: false,
      error: 'Invalid token',
      user: null
    };
  }
}

// Admin authorization middleware
export async function requireAdmin(request) {
  const authResult = await authenticateToken(request);
  
  if (!authResult.isAuthenticated) {
    return authResult;
  }
  
  if (authResult.user.role !== 'admin') {
    return {
      isAuthenticated: false,
      error: 'Admin access required',
      user: null
    };
  }
  
  return authResult;
}

// Rate limiting middleware
export function rateLimit(windowMs = 15 * 60 * 1000, maxRequests = 100) {
  return (request) => {
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Clean old entries
    if (!rateLimitStore.has(ip)) {
      rateLimitStore.set(ip, []);
    }
    
    const requests = rateLimitStore.get(ip).filter(time => time > windowStart);
    
    if (requests.length >= maxRequests) {
      return {
        isAllowed: false,
        error: 'Too many requests, please try again later',
        remainingRequests: 0,
        resetTime: windowStart + windowMs
      };
    }
    
    requests.push(now);
    rateLimitStore.set(ip, requests);
    
    return {
      isAllowed: true,
      error: null,
      remainingRequests: maxRequests - requests.length,
      resetTime: windowStart + windowMs
    };
  };
}

// CORS middleware
export function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': process.env.NODE_ENV === 'production' ? 
      process.env.FRONTEND_URL || 'https://yourdomain.com' : '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400'
  };
}

// Error response helper
export function createErrorResponse(message, status = 500, details = null) {
  return new Response(JSON.stringify({
    success: false,
    message,
    details,
    timestamp: new Date().toISOString()
  }), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders()
    }
  });
}

// Success response helper
export function createSuccessResponse(data, message = 'Success', status = 200) {
  return new Response(JSON.stringify({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  }), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders()
    }
  });
}

// Async error handler wrapper
export function asyncHandler(handler) {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      console.error('API Error:', error);
      
      // Mongoose validation errors
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        return createErrorResponse('Validation failed', 400, messages);
      }
      
      // Mongoose duplicate key error
      if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        return createErrorResponse(`${field} already exists`, 400);
      }
      
      // JWT errors
      if (error.name === 'JsonWebTokenError') {
        return createErrorResponse('Invalid token', 401);
      }
      
      if (error.name === 'TokenExpiredError') {
        return createErrorResponse('Token expired', 401);
      }
      
      return createErrorResponse('Internal server error', 500);
    }
  };
}
