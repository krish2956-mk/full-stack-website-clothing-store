'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ProductDetail = ({ product, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleAddToCart = () => {
    if (!selectedSize || (product.colors && !selectedColor)) {
      setShowError(true);
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product, selectedSize, selectedColor);
    }
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto hide-scrollbar relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors group"
        >
          <svg className="w-6 h-6 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square relative overflow-hidden rounded-lg">
              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h2>
              
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">{product.discountPrice}</span>
                <span className="text-xl text-gray-500 line-through">{product.price}</span>
                <span className="text-red-600 font-semibold text-lg">{product.discount}</span>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Product Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  Experience the perfect blend of style and comfort with our premium quality clothing. 
                  Made from carefully selected materials, this piece offers exceptional durability and 
                  a luxurious feel. The design combines modern aesthetics with timeless appeal, making 
                  it a versatile addition to your wardrobe. Whether you're dressing up for a special 
                  occasion or keeping it casual, this piece will help you make a statement.
                </p>
              </div>

              {product.colors && (
                <div className="mb-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Select Color</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`py-3 text-center rounded-md transition-colors duration-200 ${
                          selectedColor === color
                            ? 'bg-gray-900 text-white'
                            : 'border border-gray-300 text-gray-900 hover:bg-gray-50'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Select Size</h3>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-center rounded-md transition-colors duration-200 ${
                        selectedSize === size
                          ? 'bg-gray-900 text-white'
                          : 'border border-gray-300 text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center border border-gray-300 rounded-md w-40">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                className="w-full bg-gray-900 text-white py-4 rounded-md hover:bg-gray-800 transition-colors text-lg font-medium"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              {showError && (
                <p className="text-red-500 text-sm mt-3 text-center">
                  {!selectedSize ? 'Please select a size' : 'Please select a color'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail; 