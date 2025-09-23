"use client";

import { useRouter } from "next/navigation";

const Categories = () => {
  const router = useRouter();

  const categories = [
    {
      id: 1,
      name: "Women's Collection",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      description: "Discover our latest women's fashion trends",
      color: "from-pink-500/40 to-purple-500/40",
      path: "/women"
    },
    {
      id: 2,
      name: "Men's Collection",
      image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      description: "Back to Basics: Timeless Men's Fashion",
      color: "from-blue-500/40 to-indigo-500/40",
      path: "/men"
    },
    {
      id: 3,
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2072&q=80",
      description: "Golden Touch: Luxury Accessories Collection",
      color: "from-amber-500/40 to-orange-500/40",
      path: "/accessories"
    }
  ];

  const handleShopNow = (path) => {
    router.push(path);
  };

  return (
    <section id="categories" className="py-16 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600">Discover our curated collections</p>
        </div>
        <div className="space-y-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <div className="relative h-[200px] md:h-[250px]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-center tracking-wider items-center text-center p-6">
                <h3 className="text-2xl border-2 p-3 bg-white/40 border-[#7D0A0A] md:text-3xl text-[#7D0A0A] mb-2">
                  {category.name}
                </h3>
                <p className="text-white mb-4">{category.description}</p>
                <button 
                  onClick={() => handleShopNow(category.path)}
                  className="px-6 py-2 bg-white text-gray-900 rounded-md hover:bg-gray-100 transition-colors duration-300"
                >
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories; 