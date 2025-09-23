'use client';

const Hero = () => {
  const scrollToCategories = () => {
    const categoriesSection = document.getElementById('categories');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="relative bg-black min-h-[600px] md:h-[800px]">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="/hero-bg.jpg"
          alt="Golden Thread Fashion Collection"
          loading="eager"
          priority
        />
        <div className="absolute inset-0 bg-black/70" aria-hidden="true"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="inline-block bg-white/10 px-6 md:px-8 py-3 md:py-4 border border-white">
          <h1 className="text-3xl md:text-5xl lg:text-6xl text-white pt-2 md:pt-3 mb-4 md:mb-6">
            <span className="tracking-wider font-octagon">Golden</span>{" "}
            <span className="text-[#FFD700] font-melino">Thread</span>
          </h1>
        </div>
        <p className="mt-4 md:mt-6 text-lg md:text-xl text-gray-200 max-w-3xl">
          Discover luxury fashion with our curated collection of premium clothing and accessories.
          Where elegance meets contemporary style.
        </p>
        <div className="mt-8 md:mt-10">
          <button
            onClick={scrollToCategories}
            className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 border-2 border-white text-base rounded-md text-white hover:bg-white hover:text-black transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            aria-label="Explore our collection"
          >
            Explore Collection
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              aria-hidden="true"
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
    </div>
  );
};

export default Hero; 