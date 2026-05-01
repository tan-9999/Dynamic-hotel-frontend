import React, { useState, useEffect } from 'react';

const Specials = () => {
  const [specials, setSpecials] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSpecialsData = async () => {
      try {
        setLoading(true);

        // Fetch Restaurant Info (This contains the phone number AND the nested specials array)
        const response = await fetch('http://localhost:8000/api/info/');
        if (!response.ok) throw new Error('Failed to fetch specials');

        const data = await response.json();

        if (data.length > 0) {
          setRestaurantInfo(data[0]);

          // Since we used a nested serializer in Django, specials are attached directly to the info!
          if (data[0].specials) {
            setSpecials(data[0].specials);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialsData();
  }, []);

  if (loading) {
    return (
      <section id="specials" className="py-16 md:py-20 bg-gradient-to-br from-primary to-secondary flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-white"></div>
      </section>
    );
  }

  if (error || !restaurantInfo) {
    return null; // Gracefully hide the section if there's an error
  }

  return (
    <section id="specials" className="py-16 md:py-20 bg-gradient-to-br from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
            Special Offerings
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto font-body">
            Exclusive deals and packages for our valued guests
          </p>
        </div>

        {/* Render the specials if they exist */}
        {specials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {specials.map((special) => (
              <div
                key={special.id}
                className="bg-white rounded-xl shadow-2xl p-8 transform hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">
                  {special.title}
                </h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed font-body">
                  {special.description}
                </p>
                <span className="inline-block bg-accent text-white font-semibold px-6 py-2 rounded-lg shadow-md">
                  {special.cta}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4 font-display">
            Today's Special? Call Us to Find Out!
          </h3>
          <a
            href={`tel:${restaurantInfo.phone}`}
            className="inline-block bg-accent hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            📞 Call Now: {restaurantInfo.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Specials;