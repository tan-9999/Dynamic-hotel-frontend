import React, { useState, useEffect } from 'react';
import { Star, Clock } from 'lucide-react';

const Hero = () => {
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        setLoading(true);
        const infoResponse = await fetch('http://localhost:8000/api/info/');
        if (infoResponse.ok) {
          const infoData = await infoResponse.json();
          if (infoData.length > 0) setRestaurantInfo(infoData[0]);
        }
      } catch (err) {
        console.error("Failed to fetch Hero data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  // PERFORMANCE FIX: Skeleton strictly matches the final DOM structure
  if (loading || !restaurantInfo) {
    return (
      <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-gray-900 pt-20 md:pt-32 pb-5 md:pb-10">
        {/* Same overlay so the background looks identical */}
        <div className="absolute inset-0 bg-blue-500/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/90"></div>
        
        {/* Exact same wrapper and margin-top as the loaded state! */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-[-30px] w-full flex flex-col items-center">
          
          {/* Rating Badge Skeleton */}
          <div className="mb-6 md:mb-8 h-10 w-48 bg-white/20 animate-pulse rounded-full"></div>
          
          {/* Title Skeleton */}
          <div className="h-16 md:h-24 w-3/4 max-w-2xl bg-white/20 animate-pulse rounded-lg mb-6"></div>
          
          {/* Tagline Skeleton */}
          <div className="h-8 w-1/2 max-w-lg bg-white/20 animate-pulse rounded mb-8 md:mb-10"></div>
          
          {/* Buttons Skeleton */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mb-10 md:mb-12 w-full sm:w-auto">
            <div className="h-14 w-full sm:w-48 bg-white/20 animate-pulse rounded-full"></div>
            <div className="h-14 w-full sm:w-48 bg-white/20 animate-pulse rounded-full"></div>
          </div>
          
          {/* Timings Skeleton */}
          <div className="h-5 w-32 bg-white/20 animate-pulse rounded"></div>
        </div>
      </section>
    );
  }

  const backgroundImage = restaurantInfo.hero_image 
    ? restaurantInfo.hero_image 
    : 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg';

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center bg-cover bg-center overflow-hidden pt-20 md:pt-32 pb-5 md:pb-10 2xl:bg-fixed transition-all duration-700"
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div className="absolute inset-0 bg-blue-500/90 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/90"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-[-30px]">
        
        <div className="flex items-center justify-center mb-6 md:mb-8">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full shadow-2xl flex items-center gap-3">
            <div className="flex gap-1">
              {[...Array(Math.floor(restaurantInfo.rating))].map((_, i) => (
                <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-orange-400 text-orange-400" />
              ))}
              {restaurantInfo.rating % 1 !== 0 && (
                <Star className="w-4 h-4 md:w-5 md:h-5 text-orange-400/50" />
              )}
            </div>
            
            <span className="text-white font-medium tracking-wide border-l border-white/20 pl-3 text-sm md:text-base">
              {restaurantInfo.rating} ({restaurantInfo.total_reviews}+ reviews)
            </span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-display drop-shadow-lg">
          Authentic  <br />
          Coastal Flavors in<br />
          Mumbai
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-blue-50 mb-8 md:mb-10 font-body max-w-3xl mx-auto font-light leading-relaxed">
          {restaurantInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mb-10 md:mb-12">
          <a
            href="#reservation"
            className="bg-accent hover:bg-orange-600 text-white font-bold text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300 ring-4 ring-orange-500/20"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="bg-transparent hover:bg-white/10 text-white font-bold text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white"
          >
            View Full Menu
          </a>
        </div>

        <p className="text-white/80 text-sm md:text-base font-body flex items-center justify-center gap-2">
          <Clock className="w-5 h-5" />
          {restaurantInfo.timings}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 transform rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="#FFFFFF"
            opacity=".25"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            fill="#FFFFFF"
            opacity=".5"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="#FFFFFF"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;