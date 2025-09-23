import { connectDB } from '../../../../lib/db.js';
import Product from '../../../models/Product.js';
import { productSchema, validateRequest } from '../../../../lib/validation.js';
import { authenticateToken, requireAdmin, createErrorResponse, createSuccessResponse, asyncHandler } from '../../../../lib/middleware.js';

// GET /api/products/[id] - Get single product
export const GET = asyncHandler(async (request, { params }) => {
  await connectDB();

  const { id } = params;

  try {
    const product = await Product.findOne({
      $or: [
        { _id: id },
        { slug: id }
      ],
      isActive: true
    }).populate('reviews.user', 'name');

    if (!product) {
      return createErrorResponse('Product not found', 404);
    }

    // Increment view count
    await Product.findByIdAndUpdate(product._id, { $inc: { viewCount: 1 } });

    return createSuccessResponse(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return createErrorResponse('Failed to fetch product', 500);
  }
});

// PUT /api/products/[id] - Update product (Admin only)
export const PUT = asyncHandler(async (request, { params }) => {
  // Authenticate and authorize
  const authResult = await requireAdmin(request);
  if (!authResult.isAuthenticated) {
    return createErrorResponse(authResult.error, 401);
  }

  await connectDB();

  const { id } = params;

  try {
    const product = await Product.findById(id);
    if (!product) {
      return createErrorResponse('Product not found', 404);
    }

    // Validate input (partial validation for updates)
    const body = await request.json();
    
    // Update product
    Object.keys(body).forEach(key => {
      if (key !== '_id' && key !== 'createdBy' && key !== 'reviews') {
        product[key] = body[key];
      }
    });

    // Update slug if name changed
    if (body.name && body.name !== product.name) {
      const newSlug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      
      const existingProduct = await Product.findOne({ 
        slug: newSlug, 
        _id: { $ne: id } 
      });
      
      product.slug = existingProduct ? `${newSlug}-${Date.now()}` : newSlug;
    }

    await product.save();

    return createSuccessResponse(product, 'Product updated successfully');
  } catch (error) {
    console.error('Error updating product:', error);
    return createErrorResponse('Failed to update product', 500);
  }
});

// DELETE /api/products/[id] - Delete product (Admin only)
export const DELETE = asyncHandler(async (request, { params }) => {
  // Authenticate and authorize
  const authResult = await requireAdmin(request);
  if (!authResult.isAuthenticated) {
    return createErrorResponse(authResult.error, 401);
  }

  await connectDB();

  const { id } = params;

  try {
    const product = await Product.findById(id);
    if (!product) {
      return createErrorResponse('Product not found', 404);
    }

    // Soft delete by setting isActive to false
    product.isActive = false;
    await product.save();

    return createSuccessResponse(null, 'Product deleted successfully');
  } catch (error) {
    console.error('Error deleting product:', error);
    return createErrorResponse('Failed to delete product', 500);
  }
});

// Handle OPTIONS for CORS
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
