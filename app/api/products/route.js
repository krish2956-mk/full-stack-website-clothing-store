import { connectDB } from '../../../lib/db.js';
import Product from '../../models/Product.js';
import { productSchema, validateRequest } from '../../../lib/validation.js';
import { authenticateToken, requireAdmin, createErrorResponse, createSuccessResponse, asyncHandler } from '../../../lib/middleware.js';

// GET /api/products - Get products with filtering and pagination
export const GET = asyncHandler(async (request) => {
  await connectDB();

  const { searchParams } = new URL(request.url);
  
  // Parse query parameters
  const page = parseInt(searchParams.get('page')) || 1;
  const limit = Math.min(parseInt(searchParams.get('limit')) || 20, 100); // Max 100 items per page
  const skip = (page - 1) * limit;
  
  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');
  const search = searchParams.get('search');
  const minPrice = parseFloat(searchParams.get('minPrice')) || 0;
  const maxPrice = parseFloat(searchParams.get('maxPrice')) || Number.MAX_SAFE_INTEGER;
  const sortBy = searchParams.get('sortBy') || 'createdAt';
  const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;
  const featured = searchParams.get('featured') === 'true';
  const newArrivals = searchParams.get('newArrivals') === 'true';
  const inStock = searchParams.get('inStock') === 'true';

  // Build query
  let query = { isActive: true };

  if (category) {
    query.category = category;
  }

  if (subcategory) {
    query.subcategory = subcategory;
  }

  if (featured) {
    query.isFeatured = true;
  }

  if (newArrivals) {
    query.isNewArrival = true;
  }

  if (inStock) {
    query.totalStock = { $gt: 0 };
  }

  // Price filtering
  if (minPrice > 0 || maxPrice < Number.MAX_SAFE_INTEGER) {
    query.$or = [
      { 
        salePrice: { $exists: true, $gte: minPrice, $lte: maxPrice }
      },
      { 
        salePrice: { $exists: false },
        basePrice: { $gte: minPrice, $lte: maxPrice }
      }
    ];
  }

  // Search functionality
  if (search) {
    query.$and = query.$and || [];
    query.$and.push({
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { brand: { $regex: search, $options: 'i' } }
      ]
    });
  }

  // Build sort object
  const sort = {};
  sort[sortBy] = sortOrder;

  try {
    const [products, totalCount] = await Promise.all([
      Product.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .select('-reviews -createdBy')
        .populate('createdBy', 'name'),
      Product.countDocuments(query)
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return createSuccessResponse({
      products,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      },
      filters: {
        category,
        subcategory,
        search,
        minPrice,
        maxPrice,
        featured,
        newArrivals,
        inStock
      }
    });

  } catch (error) {
    console.error('Error fetching products:', error);
    return createErrorResponse('Failed to fetch products', 500);
  }
});

// POST /api/products - Create new product (Admin only)
export const POST = asyncHandler(async (request) => {
  // Authenticate and authorize
  const authResult = await requireAdmin(request);
  if (!authResult.isAuthenticated) {
    return createErrorResponse(authResult.error, 401);
  }

  // Validate input
  const validation = await validateRequest(productSchema)(request);
  if (!validation.isValid) {
    return createErrorResponse('Validation failed', 400, validation.errors);
  }

  await connectDB();

  const productData = validation.data;
  
  // Generate slug from name
  productData.slug = productData.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  // Check if slug already exists
  const existingProduct = await Product.findOne({ slug: productData.slug });
  if (existingProduct) {
    productData.slug = `${productData.slug}-${Date.now()}`;
  }

  // Set creator
  productData.createdBy = authResult.user._id;

  try {
    const product = await Product.create(productData);
    
    return createSuccessResponse(product, 'Product created successfully', 201);
  } catch (error) {
    console.error('Error creating product:', error);
    
    if (error.code === 11000) {
      return createErrorResponse('Product with this slug already exists', 409);
    }
    
    return createErrorResponse('Failed to create product', 500);
  }
});

// Handle OPTIONS for CORS
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
