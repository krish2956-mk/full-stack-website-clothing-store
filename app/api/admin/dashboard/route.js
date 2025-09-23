import { connectDB } from '../../../../lib/db.js';
import User from '../../../models/User.js';
import Product from '../../../models/Product.js';
import Order from '../../../models/Order.js';
import { requireAdmin, createErrorResponse, createSuccessResponse, asyncHandler } from '../../../../lib/middleware.js';

// GET /api/admin/dashboard - Get dashboard statistics
export const GET = asyncHandler(async (request) => {
  // Authenticate and authorize
  const authResult = await requireAdmin(request);
  if (!authResult.isAuthenticated) {
    return createErrorResponse(authResult.error, 401);
  }

  const dbConnection = await connectDB();
  if (!dbConnection) {
    return createErrorResponse('Database connection not available', 503);
  }

  const { searchParams } = new URL(request.url);
  const period = searchParams.get('period') || '30'; // days
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(period));

  try {
    // Get basic counts
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      activeProducts,
      newUsers,
      recentOrders,
      totalRevenue
    ] = await Promise.all([
      User.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Product.countDocuments({ isActive: true, totalStock: { $gt: 0 } }),
      User.countDocuments({ 
        createdAt: { $gte: startDate },
        isActive: true 
      }),
      Order.countDocuments({ 
        createdAt: { $gte: startDate } 
      }),
      Order.aggregate([
        { $match: { paymentStatus: 'completed' } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ])
    ]);

    // Get revenue by period
    const revenueByPeriod = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          paymentStatus: 'completed'
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          revenue: { $sum: '$total' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    // Get top selling products
    const topProducts = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.productId',
          name: { $first: '$items.name' },
          totalSold: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 10 }
    ]);

    // Get order status breakdown
    const orderStatusBreakdown = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get user growth
    const userGrowth = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          newUsers: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    // Get low stock products
    const lowStockProducts = await Product.find({
      isActive: true,
      totalStock: { $lte: 10, $gt: 0 }
    }).select('name totalStock category subcategory').limit(20);

    // Get recent orders
    const recentOrdersList = await Order.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name email')
      .select('_id total status createdAt userId items');

    return createSuccessResponse({
      overview: {
        totalUsers,
        totalProducts,
        totalOrders,
        activeProducts,
        newUsers,
        recentOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        period: parseInt(period)
      },
      charts: {
        revenueByPeriod,
        userGrowth,
        orderStatusBreakdown
      },
      topProducts,
      lowStockProducts,
      recentOrdersList
    });

  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return createErrorResponse('Failed to fetch dashboard data', 500);
  }
});

// Handle OPTIONS for CORS
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
