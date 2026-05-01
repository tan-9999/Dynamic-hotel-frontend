import React from 'react';
import { Fish, Anchor, Users, Truck } from 'lucide-react';

const highlights = [
  {
    id: 1,
    icon: <Fish className="w-8 h-8 text-orange-500" />,
    title: "Signature Seafood Thalis",
    description: "Experience authentic coastal flavors with our famous Surmai, Prawns & Bombil thalis"
  },
  {
    id: 2,
    icon: <Anchor className="w-8 h-8 text-teal-500" />,
    title: "Coastal Specialties",
    description: "Traditional recipes passed down through generations, cooked to perfection"
  },
  {
    id: 3,
    icon: <Users className="w-8 h-8 text-blue-500" />,
    title: "Family-Friendly Ambience",
    description: "Comfortable seating and warm hospitality for groups and families"
  },
  {
    id: 4,
    icon: <Truck className="w-8 h-8 text-green-500" />,
    title: "Multiple Service Options",
    description: "Dine-in, Takeaway & No-contact Delivery available"
  }
];

const Highlights = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((highlight) => (
            <div
              key={highlight.id}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center text-center transform hover:-translate-y-1 border border-blue-100"
            >
              {/* Icon Wrapper: Centered, white background, larger padding */}
              <div className="mb-5 p-4 bg-white rounded-full shadow-sm ring-1 ring-blue-100 flex items-center justify-center">
                {/* Scale up the icon provided from data */}
                <div className="transform scale-150">
                  {highlight.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">
                {highlight.title}
              </h3>
              <p className="text-gray-600 leading-relaxed font-body text-sm">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;