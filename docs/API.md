# Golden Thread API Documentation

## Overview

The Golden Thread API is a RESTful API built with Next.js 13+ App Router, providing comprehensive e-commerce functionality for a luxury fashion store.

## Base URL
```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Rate Limiting

- **Authentication endpoints**: 10 requests per 15 minutes
- **Signup endpoint**: 5 requests per hour
- **General endpoints**: 100 requests per 15 minutes

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "details": ["Additional error details"],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Success Responses

All successful responses follow this format:
```json
{
  "success": true,
  "message": "Success message",
  "data": { /* response data */ },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Authentication Endpoints

### POST /api/auth/signup
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

**Response (201):**
```json
{
  "success": true,
  "message": "Account created successfully. Please check your email for verification.",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isEmailVerified": false,
      "loyaltyPoints": 0,
      "totalSpent": 0,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### POST /api/auth/login
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isEmailVerified": true,
      "loyaltyPoints": 150,
      "totalSpent": 299.99,
      "lastLogin": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

## Product Endpoints

### GET /api/products
Get products with filtering and pagination.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (max: 100, default: 20)
- `category` (string): Filter by category (men, women, accessories)
- `subcategory` (string): Filter by subcategory
- `search` (string): Search in name, description, tags, brand
- `minPrice` (number): Minimum price filter
- `maxPrice` (number): Maximum price filter
- `sortBy` (string): Sort field (default: createdAt)
- `sortOrder` (string): asc or desc (default: desc)
- `featured` (boolean): Filter featured products
- `newArrivals` (boolean): Filter new arrivals
- `inStock` (boolean): Filter products in stock

**Example Request:**
```
GET /api/products?category=women&minPrice=50&maxPrice=200&page=1&limit=12
```

**Response (200):**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "products": [
      {
        "id": "product-id",
        "name": "Designer Dress",
        "slug": "designer-dress",
        "description": "Beautiful designer dress...",
        "category": "women",
        "subcategory": "dresses",
        "brand": "Luxury Brand",
        "basePrice": 299.99,
        "salePrice": 249.99,
        "currentPrice": 249.99,
        "discountPercentage": 17,
        "totalStock": 15,
        "isAvailable": true,
        "averageRating": 4.5,
        "totalReviews": 23,
        "images": [
          {
            "url": "image-url",
            "alt": "Designer Dress",
            "isPrimary": true
          }
        ],
        "variants": [
          {
            "size": "M",
            "color": "Blue",
            "colorCode": "#0066CC",
            "stock": 5,
            "price": 249.99,
            "sku": "DD-BLUE-M"
          }
        ],
        "tags": ["designer", "formal", "blue"],
        "isFeatured": true,
        "isNewArrival": false,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalCount": 87,
      "hasNextPage": true,
      "hasPrevPage": false
    },
    "filters": {
      "category": "women",
      "minPrice": 50,
      "maxPrice": 200
    }
  }
}
```

### GET /api/products/[id]
Get single product by ID or slug.

**Response (200):**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": "product-id",
    "name": "Designer Dress",
    "slug": "designer-dress",
    "description": "Detailed product description...",
    "shortDescription": "Brief description...",
    "category": "women",
    "subcategory": "dresses",
    "brand": "Luxury Brand",
    "basePrice": 299.99,
    "salePrice": 249.99,
    "variants": [ /* variant details */ ],
    "materials": ["Cotton", "Polyester"],
    "careInstructions": ["Machine wash cold", "Do not bleach"],
    "features": ["Breathable fabric", "Wrinkle resistant"],
    "specifications": {
      "weight": "0.5kg",
      "origin": "Italy",
      "season": "spring"
    },
    "reviews": [
      {
        "id": "review-id",
        "user": {
          "name": "Jane Smith"
        },
        "rating": 5,
        "title": "Love this dress!",
        "comment": "Perfect fit and quality...",
        "helpful": ["user-id-1", "user-id-2"],
        "verified": true,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "averageRating": 4.5,
    "totalReviews": 23,
    "viewCount": 1250,
    "salesCount": 45,
    "wishlistCount": 12
  }
}
```

### POST /api/products
Create new product (Admin only).

**Headers:**
```
Authorization: Bearer <admin-jwt-token>
```

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Product description...",
  "category": "women",
  "subcategory": "dresses",
  "brand": "Brand Name",
  "basePrice": 199.99,
  "salePrice": 179.99,
  "variants": [
    {
      "size": "M",
      "color": "Red",
      "colorCode": "#FF0000",
      "stock": 10,
      "price": 179.99,
      "sku": "NP-RED-M",
      "images": ["image-url-1"]
    }
  ],
  "images": [
    {
      "url": "main-image-url",
      "alt": "New Product",
      "isPrimary": true
    }
  ],
  "tags": ["new", "trendy"],
  "isFeatured": false,
  "isNewArrival": true
}
```

---

## Admin Endpoints

### GET /api/admin/dashboard
Get dashboard statistics (Admin only).

**Headers:**
```
Authorization: Bearer <admin-jwt-token>
```

**Query Parameters:**
- `period` (number): Days to look back (default: 30)

**Response (200):**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "overview": {
      "totalUsers": 1250,
      "totalProducts": 89,
      "totalOrders": 342,
      "activeProducts": 78,
      "newUsers": 45,
      "recentOrders": 23,
      "totalRevenue": 15750.50,
      "period": 30
    },
    "charts": {
      "revenueByPeriod": [
        {
          "_id": {"year": 2024, "month": 1, "day": 15},
          "revenue": 1250.00,
          "orders": 8
        }
      ],
      "userGrowth": [
        {
          "_id": {"year": 2024, "month": 1, "day": 15},
          "newUsers": 5
        }
      ],
      "orderStatusBreakdown": [
        {"_id": "completed", "count": 145},
        {"_id": "processing", "count": 23},
        {"_id": "shipped", "count": 34}
      ]
    },
    "topProducts": [
      {
        "_id": "product-id",
        "name": "Best Seller",
        "totalSold": 45,
        "revenue": 2250.00
      }
    ],
    "lowStockProducts": [
      {
        "name": "Product Name",
        "totalStock": 3,
        "category": "women"
      }
    ],
    "recentOrdersList": [
      {
        "id": "order-id",
        "total": 199.99,
        "status": "processing",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "userId": {
          "name": "Customer Name",
          "email": "customer@example.com"
        }
      }
    ]
  }
}
```

---

## Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **401**: Unauthorized (invalid/missing token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found
- **409**: Conflict (duplicate resource)
- **423**: Locked (account locked)
- **429**: Too Many Requests (rate limited)
- **500**: Internal Server Error

---

## Data Models

### User Model
```typescript
{
  id: string
  name: string
  email: string
  role: 'user' | 'admin' | 'moderator'
  phone?: string
  addresses: Address[]
  preferences: UserPreferences
  wishlist: string[] // Product IDs
  loyaltyPoints: number
  totalSpent: number
  isActive: boolean
  isEmailVerified: boolean
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
}
```

### Product Model
```typescript
{
  id: string
  name: string
  slug: string
  description: string
  category: 'men' | 'women' | 'accessories'
  subcategory: string
  brand: string
  basePrice: number
  salePrice?: number
  variants: ProductVariant[]
  totalStock: number
  images: ProductImage[]
  reviews: Review[]
  averageRating: number
  totalReviews: number
  tags: string[]
  isFeatured: boolean
  isNewArrival: boolean
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
```

---

## Environment Variables

Required environment variables for production:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/clothing-store

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Frontend URL (for email links)
FRONTEND_URL=https://your-domain.com

# Logging
LOG_LEVEL=INFO
```

---

## Changelog

### v1.0.0 (Current)
- Initial API implementation
- Authentication system with JWT
- Product management
- User management
- Admin dashboard
- Email notifications
- Rate limiting
- Input validation
- Comprehensive error handling
- API documentation
