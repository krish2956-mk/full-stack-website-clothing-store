import Joi from 'joi';

// User validation schemas
export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 50 characters',
    'any.required': 'Name is required'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(8).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')).required().messages({
    'string.min': 'Password must be at least 8 characters long',
    'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    'any.required': 'Password is required'
  })
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required'
  })
});

// Product validation schemas
export const productSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(10).max(1000).required(),
  price: Joi.number().positive().required(),
  category: Joi.string().valid('men', 'women', 'accessories').required(),
  subcategory: Joi.string().required(),
  sizes: Joi.array().items(Joi.string().valid('XS', 'S', 'M', 'L', 'XL', 'XXL')).required(),
  colors: Joi.array().items(Joi.string()).required(),
  images: Joi.array().items(Joi.string().uri()).min(1).required(),
  stock: Joi.number().integer().min(0).required(),
  featured: Joi.boolean().default(false),
  tags: Joi.array().items(Joi.string())
});

// Order validation schemas
export const orderSchema = Joi.object({
  items: Joi.array().items(Joi.object({
    productId: Joi.string().required(),
    name: Joi.string().required(),
    price: Joi.number().positive().required(),
    quantity: Joi.number().integer().min(1).required(),
    image: Joi.string().uri().required(),
    size: Joi.string(),
    color: Joi.string()
  })).min(1).required(),
  shippingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  paymentMethod: Joi.string().valid('card', 'paypal', 'stripe').required()
});

// Cart validation schemas
export const cartItemSchema = Joi.object({
  productId: Joi.string().required(),
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().min(1).required(),
  image: Joi.string().uri().required(),
  size: Joi.string(),
  color: Joi.string()
});

// Validation middleware
export function validateRequest(schema) {
  return async (request) => {
    try {
      const body = await request.json();
      const { error, value } = schema.validate(body, { abortEarly: false });
      
      if (error) {
        const errorMessages = error.details.map(detail => detail.message);
        return {
          isValid: false,
          errors: errorMessages,
          data: null
        };
      }
      
      return {
        isValid: true,
        errors: null,
        data: value
      };
    } catch (e) {
      return {
        isValid: false,
        errors: ['Invalid JSON format'],
        data: null
      };
    }
  };
}
