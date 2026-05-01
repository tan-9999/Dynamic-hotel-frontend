import React, { useState, useEffect } from 'react';

const PopularDishes = () => {
  const [popularDishes, setPopularDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPopularDishes = async () => {
      try {
        setLoading(true);

        // Fetch all menu items from Django
        const response = await fetch('http://localhost:8000/api/menu/');

        if (!response.ok) {
          throw new Error('Failed to fetch popular dishes');
        }

        const data = await response.json();

        // Filter the data to only include items marked as popular
        // Note: Django serializes booleans to JS booleans, and snake_case (is_popular)
        const filteredData = data.filter(item => item.is_popular === true);

        setPopularDishes(filteredData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularDishes();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
      </section>
    );
  }

  // Gracefully hide the section if there's an error or no popular dishes are set
  if (error || popularDishes.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            Customer Favorites
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            Our most loved dishes that keep customers coming back
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {popularDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100 flex-shrink-0">
                {dish.image ? (
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  // Fallback if the admin forgot to upload an image
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}

                {/* Popular Badge */}
                <span className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  POPULAR
                </span>

                {/* Veg / Non-Veg Badge */}
                <span
                  className={`absolute top-3 left-3 ${dish.is_veg ? 'bg-green-500' : 'bg-red-500'
                    } text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}
                >
                  {dish.is_veg ? '🌱 VEG' : '🍖 NON-VEG'}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-display">
                  {dish.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-body flex-grow">
                  {dish.description}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-bold text-primary">
                    {dish.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;