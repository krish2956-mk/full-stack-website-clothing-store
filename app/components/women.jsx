"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ProductDetail from "./ProductDetail";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const Women = () => {
  const [selectedCategory, setSelectedCategory] = useState("Dresses");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [selectedSizes, setSelectedSizes] = useState([]);
  const { addToCart } = useCart();

  const categories = [
    "Dresses",
    "Tops & Blouses",
    "Pants & Jeans",
    "Skirts",
    "Sweaters & Cardigans",
    "Activewear"
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "newest", label: "Newest First" },
    { value: "discount", label: "Best Discount" }
  ];

  const sizes = ["XS", "S", "M", "L", "XL"];

  const products = [
    {
      id: 1,
      name: "Floral Summer Dress",
      price: "₹1,999",
      discountPrice: "₹1,499",
      image: "/womenpic/im1.png",
      colors: ["Pink", "Blue", "White"],
      sizes: ["XS", "S", "M", "L"],
      discount: "-25%"
    },
    {
      id: 2,
      name: "Casual Blouse",
      price: "₹1,499",
      discountPrice: "₹1,099",
      image: "/womenpic/im2.png",
      colors: ["White", "Black", "Navy"],
      sizes: ["XS", "S", "M"],
      discount: "-25%"
    },
    {
      id: 3,
      name: "High-Waist Jeans",
      price: "₹2,499",
      discountPrice: "₹1,999",
      image: "/womenpic/im3.png",
      colors: ["Blue", "Black"],
      sizes: ["24", "26", "28", "30"],
      discount: "-20%"
    },
    {
      id: 4,
      name: "A-Line Skirt",
      price: "₹1,799",
      discountPrice: "₹1,399",
      image: "/womenpic/im4.png",
      colors: ["Black", "Navy", "Gray"],
      sizes: ["XS", "S", "M", "L"],
      discount: "-20%"
    },
    {
      id: 5,
      name: "Casual Sweater",
      price: "₹2,299",
      discountPrice: "₹1,799",
      image: "/womenpic/im5.png",
      colors: ["Gray", "Beige", "Black"],
      sizes: ["XS", "S", "M", "L"],
      discount: "-20%"
    },
    {
      id: 6,
      name: "Yoga Set",
      price: "₹1,999",
      discountPrice: "₹1,599",
      image: "/womenpic/im6.png",
      colors: ["Purple", "Black", "Gray"],
      sizes: ["XS", "S", "M", "L"],
      discount: "-20%"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange(prev => ({
      ...prev,
      [e.target.name]: value
    }));
  };

  const filteredProducts = products
    .filter(product => {
      const price = parseInt(product.discountPrice.replace(/[^0-9]/g, ''));
      if (price < priceRange.min || price > priceRange.max) return false;

      if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes.includes(size))) return false;

      return true;
    })
    .sort((a, b) => {
      const priceA = parseInt(a.discountPrice.replace(/[^0-9]/g, ''));
      const priceB = parseInt(b.discountPrice.replace(/[^0-9]/g, ''));
      
      switch (sortBy) {
        case "price-low":
          return priceA - priceB;
        case "price-high":
          return priceB - priceA;
        case "discount":
          const discountA = parseInt(a.discount.replace(/[^0-9]/g, ''));
          const discountB = parseInt(b.discount.replace(/[^0-9]/g, ''));
          return discountB - discountA;
        default:
          return 0;
      }
    });

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full bg-white hide-scrollbar pt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="sticky top-16 z-40 bg-white py-4 border-b">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Women's Collection</h1>
              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={handleSortChange}
                  className="block w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-gray-500 focus:border-gray-500 rounded-md"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className="flex items-center text-gray-900 hover:text-gray-700"
                >
                  <span>Filter</span>
                  <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="py-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Women's Collection</h1>
            <p className="text-gray-600">
              Discover our latest women's collection featuring trendy dresses, stylish tops, comfortable pants, 
              and versatile activewear. From casual everyday pieces to elegant formal wear, find the perfect 
              outfit for any occasion. Shop our curated selection of women's clothing with the latest trends 
              and timeless classics.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 py-4 border-b">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md transition-colors duration-200 ${
                  selectedCategory === category
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-900 border border-gray-300 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {showFilter && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white p-4 rounded-lg shadow-md mb-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                      <input
                        type="number"
                        name="min"
                        value={priceRange.min}
                        onChange={handlePriceChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-gray-500 focus:border-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                      <input
                        type="number"
                        name="max"
                        value={priceRange.max}
                        onChange={handlePriceChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-gray-500 focus:border-gray-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Size</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => handleSizeToggle(size)}
                        className={`py-2 text-center rounded-md transition-colors duration-200 ${
                          selectedSizes.includes(size)
                            ? "bg-gray-900 text-white"
                            : "border border-gray-300 text-gray-900 hover:bg-gray-50"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">{product.discountPrice}</span>
                    <span className="text-sm text-gray-500 line-through">{product.price}</span>
                    <span className="text-red-600 font-semibold">{product.discount}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </>
  );
};

export default Women;
