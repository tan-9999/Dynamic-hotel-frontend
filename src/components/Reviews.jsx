import React, { useState, useEffect } from 'react';
import { User, Star } from "lucide-react";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviewsData = async () => {
      try {
        setLoading(true);
        
        // 1. Fetch Restaurant Info (for the average rating and total counts)
        const infoResponse = await fetch('http://localhost:8000/api/info/');
        if (!infoResponse.ok) throw new Error('Failed to fetch restaurant info');
        const infoData = await infoResponse.json();
        if (infoData.length > 0) setRestaurantInfo(infoData[0]);

        // 2. Fetch the Reviews
        const reviewsResponse = await fetch('http://localhost:8000/api/reviews/');
        if (!reviewsResponse.ok) throw new Error('Failed to fetch reviews');
        const reviewsData = await reviewsResponse.json();
        setReviews(reviewsData);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviewsData();
  }, []);

  // Helper to render stars using Lucide icons for sharpness
  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-5 h-5 ${i < rating ? "fill-orange-500 text-orange-500" : "text-gray-300"}`} 
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
      </section>
    );
  }

  if (error || !restaurantInfo || reviews.length === 0) {
    return null; // Gracefully hide the section if there's an error or no reviews exist
  }

  return (
    <section id="reviews" className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with rating */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 bg-orange-50 inline-flex px-4 py-2 rounded-full border border-orange-100">
            {/* Round the average rating down for the visual stars */}
            <span className="flex text-orange-500">{renderStars(Math.floor(restaurantInfo.rating))}</span> 
            <span className="text-gray-800 font-semibold text-sm">
              {restaurantInfo.rating} ({restaurantInfo.total_reviews}+ reviews)
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            Real reviews from real people who love our food
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 flex flex-col justify-between"
            >
              <div>
                {/* Rating */}
                <div className="mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-6 leading-relaxed font-body italic">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Info - Updated Layout */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-4 mt-auto">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 border border-blue-100 text-blue-600">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 font-body text-sm">{review.name}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500 font-body">{review.date_posted}</p> {/* Changed from review.date to review.date_posted */}
                    {review.is_local_guide && ( // Changed from review.isLocalGuide to review.is_local_guide
                      <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
                        Local Guide
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4 font-body">Want to share your experience? Leave us a review!</p>
          <a
            href={restaurantInfo.google_maps_link} // Use the dynamic maps link instead of #
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
          >
            Write a Review on Google
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;