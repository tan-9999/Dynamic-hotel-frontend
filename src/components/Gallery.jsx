import React, { useState, useEffect } from 'react';

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/api/gallery/');
        
        if (!response.ok) {
          throw new Error('Failed to fetch gallery images');
        }
        
        const data = await response.json();
        setGalleryImages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // PERFORMANCE FIX: Skeleton loader grid instead of a spinner (Improves FCP & Speed Index)
  if (loading) {
    return (
      <section id="gallery" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-10 w-48 bg-gray-200 animate-pulse rounded mx-auto mb-4"></div>
            <div className="h-6 w-96 bg-gray-200 animate-pulse rounded mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-lg aspect-square"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="gallery" className="py-16 md:py-20 bg-white text-center">
        <p className="text-red-600 font-semibold text-lg">Failed to load gallery.</p>
        <p className="text-gray-500">{error}</p>
      </section>
    );
  }

  if (galleryImages.length === 0) {
    return (
      <section id="gallery" className="py-16 md:py-20 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">Gallery</h2>
          <p className="text-gray-500">No images have been uploaded yet. Please add images via the Admin panel.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            Gallery
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            A visual feast of our dishes and ambience
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 aspect-square group"
            >
              <img
                src={image.image}
                alt={image.alt_text}
                loading="lazy" // PERFORMANCE FIX: Lazy load below-the-fold images
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                <p className="text-white font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 font-body">
                  {image.alt_text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;