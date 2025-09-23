import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  title: {
    type: String,
    required: true,
    maxlength: 100
  },
  comment: {
    type: String,
    required: true,
    maxlength: 1000
  },
  helpful: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  verified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const variantSchema = new mongoose.Schema({
  size: {
    type: String,
    required: true,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  },
  color: {
    type: String,
    required: true
  },
  colorCode: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  sku: {
    type: String,
    required: true,
    unique: true
  },
  images: [{
    type: String,
    required: true
  }]
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    maxlength: [100, 'Product name cannot exceed 100 characters'],
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: ['men', 'women', 'accessories'],
    lowercase: true
  },
  subcategory: {
    type: String,
    required: [true, 'Product subcategory is required'],
    enum: [
      'shirts', 'pants', 'dresses', 'skirts', 'tops', 'jackets', 
      'shoes', 'bags', 'jewelry', 'watches', 'belts', 'hats',
      'underwear', 'socks', 'activewear', 'swimwear', 'formal'
    ]
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  basePrice: {
    type: Number,
    required: [true, 'Base price is required'],
    min: [0, 'Price cannot be negative']
  },
  salePrice: {
    type: Number,
    min: [0, 'Sale price cannot be negative']
  },
  variants: [variantSchema],
  totalStock: {
    type: Number,
    default: 0
  },
  materials: [{
    type: String,
    trim: true
  }],
  careInstructions: [{
    type: String,
    trim: true
  }],
  features: [{
    type: String,
    trim: true
  }],
  tags: [{
    type: String,
    lowercase: true,
    trim: true
  }],
  reviews: [reviewSchema],
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      required: true
    },
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  specifications: {
    weight: String,
    dimensions: String,
    origin: String,
    season: {
      type: String,
      enum: ['spring', 'summer', 'fall', 'winter', 'all-season']
    }
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: false
  },
  viewCount: {
    type: Number,
    default: 0
  },
  salesCount: {
    type: Number,
    default: 0
  },
  wishlistCount: {
    type: Number,
    default: 0
  },
  publishedAt: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
productSchema.index({ category: 1, subcategory: 1 });
productSchema.index({ slug: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });
productSchema.index({ averageRating: -1 });
productSchema.index({ salesCount: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ tags: 1 });
productSchema.index({ 'variants.sku': 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.salePrice && this.salePrice < this.basePrice) {
    return Math.round(((this.basePrice - this.salePrice) / this.basePrice) * 100);
  }
  return 0;
});

// Virtual for current price
productSchema.virtual('currentPrice').get(function() {
  return this.salePrice && this.salePrice < this.basePrice ? this.salePrice : this.basePrice;
});

// Virtual for availability status
productSchema.virtual('isAvailable').get(function() {
  return this.totalStock > 0 && this.isActive;
});

// Pre-save middleware to calculate total stock
productSchema.pre('save', function(next) {
  if (this.variants && this.variants.length > 0) {
    this.totalStock = this.variants.reduce((total, variant) => total + variant.stock, 0);
  }
  
  // Set published date if not set and product is active
  if (this.isActive && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  next();
});

// Method to calculate average rating
productSchema.methods.calculateAverageRating = function() {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
    this.totalReviews = 0;
    return;
  }
  
  const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
  this.averageRating = (sum / this.reviews.length).toFixed(1);
  this.totalReviews = this.reviews.length;
};

// Method to add review
productSchema.methods.addReview = function(userId, rating, title, comment) {
  // Check if user already reviewed this product
  const existingReview = this.reviews.find(review => review.user.toString() === userId.toString());
  
  if (existingReview) {
    throw new Error('User has already reviewed this product');
  }
  
  this.reviews.push({
    user: userId,
    rating,
    title,
    comment
  });
  
  this.calculateAverageRating();
  return this.save();
};

// Method to update stock for specific variant
productSchema.methods.updateVariantStock = function(variantId, quantity) {
  const variant = this.variants.id(variantId);
  if (!variant) {
    throw new Error('Variant not found');
  }
  
  if (variant.stock < quantity) {
    throw new Error('Insufficient stock');
  }
  
  variant.stock -= quantity;
  this.totalStock = this.variants.reduce((total, v) => total + v.stock, 0);
  
  return this.save();
};

// Static method to find products by category
productSchema.statics.findByCategory = function(category, options = {}) {
  const query = { category, isActive: true };
  
  if (options.subcategory) {
    query.subcategory = options.subcategory;
  }
  
  if (options.inStock) {
    query.totalStock = { $gt: 0 };
  }
  
  return this.find(query)
    .sort(options.sort || { createdAt: -1 })
    .limit(options.limit || 20)
    .skip(options.skip || 0);
};

// Static method for search
productSchema.statics.search = function(searchTerm, options = {}) {
  const query = {
    $and: [
      { isActive: true },
      {
        $or: [
          { name: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { tags: { $in: [new RegExp(searchTerm, 'i')] } },
          { brand: { $regex: searchTerm, $options: 'i' } }
        ]
      }
    ]
  };
  
  if (options.category) {
    query.$and.push({ category: options.category });
  }
  
  if (options.priceRange) {
    query.$and.push({
      $or: [
        { salePrice: { $gte: options.priceRange.min, $lte: options.priceRange.max } },
        { 
          salePrice: { $exists: false },
          basePrice: { $gte: options.priceRange.min, $lte: options.priceRange.max }
        }
      ]
    });
  }
  
  return this.find(query)
    .sort(options.sort || { averageRating: -1, salesCount: -1 })
    .limit(options.limit || 20)
    .skip(options.skip || 0);
};

export default mongoose.models.Product || mongoose.model('Product', productSchema);
