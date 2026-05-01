import React, { useState, useEffect } from 'react';

const LocationSection = () => {
  // State to hold the fetched data
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from Django API when component mounts
  useEffect(() => {
    const fetchLocationData = async () => {
      try {
        setLoading(true);
        
        // Fetch the Restaurant Info Singleton
        const response = await fetch('http://localhost:8000/api/info/');
        if (!response.ok) throw new Error('Failed to fetch restaurant information');
        
        const data = await response.json();
        
        // Because RestaurantInfo is a single object in Django but returned as a list 
        // by the ModelViewSet, we grab the first item (index 0).
        if (data.length > 0) {
          setRestaurantInfo(data[0]);
        } else {
          throw new Error('No restaurant data found in the database');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLocationData();
  }, []);

  // Show Loading Spinner
  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </section>
    );
  }

  // Show Error Message
  if (error || !restaurantInfo) {
    return (
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
        <p className="text-red-600 text-xl font-semibold">Error: {error}</p>
        <p className="text-gray-500">Please ensure the Django backend is running and data is added via Admin.</p>
      </section>
    );
  }

  return (
    <section id="location" className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            Visit Us
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            Find us in the heart of Mumbai
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl overflow-hidden shadow-lg h-96">
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">📍</div>
                <p className="text-gray-700 font-semibold mb-6 font-body leading-relaxed">
                  {restaurantInfo.address}
                </p>
                <a
                  href={restaurantInfo.google_maps_link} // Changed from googleMapsLink to match Django snake_case
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transform hover:scale-105 transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact Info & Hours */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📍</span>
                  <div>
                    <p className="font-semibold text-gray-900 font-body">Address</p>
                    <p className="text-gray-600 font-body">{restaurantInfo.address}</p>
                    <p className="text-sm text-gray-500 mt-1 font-body">
                      Plus Code: {restaurantInfo.plus_code} {/* Changed from plusCode */}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">📞</span>
                  <div>
                    <p className="font-semibold text-gray-900 font-body">Phone</p>
                    <a
                      href={`tel:${restaurantInfo.phone}`}
                      className="text-primary hover:text-blue-700 font-medium font-body"
                    >
                      {restaurantInfo.phone}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="flex-1 bg-accent hover:bg-orange-600 text-white font-semibold px-4 py-3 rounded-lg text-center transition-colors duration-200"
                >
                  📞 Call Now
                </a>
                <a
                  href={restaurantInfo.google_maps_link} // Changed from googleMapsLink
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary hover:bg-blue-600 text-white font-semibold px-4 py-3 rounded-lg text-center transition-colors duration-200"
                >
                  🗺️ Directions
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-md p-6 border border-orange-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">
                Opening Hours
              </h3>
              <div className="space-y-2">
                {/* 
                  Because we set up nested serializers in Django, 
                  opening_hours comes attached automatically to the restaurantInfo object! 
                */}
                {restaurantInfo.opening_hours?.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-orange-200 last:border-0"
                  >
                    <span className="font-medium text-gray-700 font-body">
                      {schedule.day}
                    </span>
                    <span className="text-gray-600 font-body">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;