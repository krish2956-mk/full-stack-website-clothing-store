"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Raleway } from 'next/font/google';
import { useRouter } from "next/navigation";

const raleway = Raleway({ subsets: ['latin'] });

const Photos = ({ products }) => {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const photos = [
    {
      id: 1,
      image: "img1.png",
      alt: "Cotton T-shirt",
      price: "₹1999",
      category: "men",
      productId: "cotton-tshirt"
    },
    {
      id: 2,
      image: "img2.png",
      alt: "loose fit printed vest top",
      price: "₹3999",
      category: "men",
      productId: "loose-fit-vest"
    },
    {
      id: 3,
      image: "img3.png",
      alt: "Embroidered halterneck dress",
      price: "₹2999",
      category: "women",
      productId: "halterneck-dress"
    },
  ];

  const handleViewCollection = (photo) => {
    if (photo.category === "men") {
      localStorage.setItem('selectedProductId', photo.productId);
      router.push('/men');
    } else {
      router.push(`/women?product=${photo.productId}`);
    }
  };

  const handleAddToCart = (product) => {
 
    console.log('Add to cart:', product);
  };

  return (
    <>
      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className={`text-2xl font-semibold text-gray-900 mb-2 tracking-wider ${raleway.className}`}>
              Our Collection
            </h2>
            <p className={`text-gray-600 tracking-wide ${raleway.className}`}>Explore our curated fashion pieces</p>
          </div>

          <div className="flex flex-col gap-8">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-lg shadow-lg w-full"
              >
                <div className="relative h-[350px]">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <svg
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 9 }}
                  >
                    <circle 
                      cx="50%" 
                      cy={photo.id === 1 ? "40%" : "50%"} 
                      r="3" 
                      fill="red" 
                    />
                    {/* Lines */}
                    <line
                      x1="50%"
                      y1={photo.id === 1 ? "40%" : "50%"}
                      x2="75%"
                      y2={photo.id === 1 ? "10%" : "20%"}
                      stroke="red"
                      strokeWidth="1"
                    />
                    <line
                      x1="75%"
                      y1={photo.id === 1 ? "10%" : "20%"}
                      x2="85%"
                      y2={photo.id === 1 ? "10%" : "20%"}
                      stroke="red"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <div className={`absolute ${photo.id === 1 ? 'top-[4%]' : 'top-[14%]'} right-4 z-10`}>
                  <div
                    className="bg-red-500 text-white px-6 py-2 rounded-lg"
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% 100%, 0 100%, 15% 50%)",
                    }}
                  >
                    <span className={`text-lg font-semibold tracking-wider ${raleway.className}`}>{photo.price}</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-4">
                  <h3 className={`text-xl text-white mb-2 truncate tracking-wider ${raleway.className}`}>
                    {photo.alt}
                  </h3>
                  <button 
                    onClick={() => handleViewCollection(photo)}
                    className={`inline-flex items-center px-4 py-2 bg-white text-black rounded-md hover:bg-gray-100 transition-colors duration-300 w-fit text-base tracking-wider ${raleway.className}`}
                  >
                    View Collection
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Photos;
