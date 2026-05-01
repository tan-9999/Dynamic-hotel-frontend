import React, { useState, useEffect } from 'react';

const ReservationForm = () => {
  // --- Dynamic Sidebar Data ---
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  
  useEffect(() => {
    // Fetch info for the sidebar phone number and maps link
    fetch('http://localhost:8000/api/info/')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) setRestaurantInfo(data[0]);
      });
  }, []);

  // --- Form Logic ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      // POST the data to your new Django endpoint
      const response = await fetch('http://localhost:8000/api/reservations/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit reservation. Please try again.');
      }

      // Success!
      setSubmitStatus({ 
        type: 'success', 
        message: 'Thank you! Your reservation request has been submitted. We will contact you shortly to confirm.' 
      });
      
      // Clear the form
      setFormData({
        name: '', phone: '', date: '', time: '', guests: '2', message: ''
      });

    } catch (error) {
      setSubmitStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservation" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            Reserve Your Table
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            Book your table in seconds and enjoy an unforgettable coastal dining experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">
                Booking Details
              </h3>
              
              {/* Status Messages */}
              {submitStatus.message && (
                <div className={`p-4 mb-6 rounded-lg ${submitStatus.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2 font-body">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2 font-body">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                {/* Date and Time Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-gray-700 font-semibold mb-2 font-body">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="time" className="block text-gray-700 font-semibold mb-2 font-body">
                      Time *
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
                    />
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label htmlFor="guests" className="block text-gray-700 font-semibold mb-2 font-body">
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="10+">More than 10 guests</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2 font-body">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none font-body"
                    placeholder="Any dietary preferences, allergies, or special occasions?"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-lg shadow-lg transform transition-all duration-200 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'}`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Reservation Request'}
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          {restaurantInfo && (
            <div className="space-y-6">
              {/* Call for Instant Booking */}
              <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-xl p-6 text-center text-white">
                <div className="text-5xl mb-4">📞</div>
                <h3 className="text-xl font-bold mb-2 font-display">
                  Call for Instant Booking
                </h3>
                <p className="text-blue-100 mb-4 text-sm font-body">
                  Speak directly with our team for immediate reservations
                </p>
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="block bg-white text-primary hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  Call Now: {restaurantInfo.phone}
                </a>
              </div>

              {/* Get Directions */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
                <div className="text-5xl mb-4">📍</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 font-display">
                  Get Directions
                </h3>
                <p className="text-gray-600 mb-4 text-sm font-body">
                  Find your way to us easily with Google Maps
                </p>
                <a
                  href={restaurantInfo.google_maps_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-primary hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  Open in Maps
                </a>
              </div>

              {/* Reservation Policy */}
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-md p-6 border border-orange-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3 font-display">
                  Reservation Policy
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 font-body">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Reservations recommended for groups of 6 or more</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>We will call you to confirm your booking within 2 hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Please arrive 10 minutes before your reservation time</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>For same-day bookings, please call us directly</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;


// import React, { useState } from 'react';
// import { restaurantInfo } from '../data/data';

// const ReservationForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     date: '',
//     time: '',
//     guests: '2',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Reservation Request:', formData);
//     alert('Thank you! Your reservation request has been submitted. We will contact you shortly.');
//     setFormData({
//       name: '',
//       phone: '',
//       date: '',
//       time: '',
//       guests: '2',
//       message: ''
//     });
//   };

//   return (
//     <section id="reservation" className="py-16 md:py-20 bg-white">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
//             Reserve Your Table
//           </h2>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
//             Book your table in seconds and enjoy an unforgettable coastal dining experience
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Booking Form */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//               <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">
//                 Booking Details
//               </h3>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Name */}
//                 <div>
//                   <label htmlFor="name" className="block text-gray-700 font-semibold mb-2 font-body">
//                     Full Name *
//                   </label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
//                     placeholder="Enter your name"
//                   />
//                 </div>

//                 {/* Phone */}
//                 <div>
//                   <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2 font-body">
//                     Phone Number *
//                   </label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
//                     placeholder="+91 XXXXX XXXXX"
//                   />
//                 </div>

//                 {/* Date and Time Row */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="date" className="block text-gray-700 font-semibold mb-2 font-body">
//                       Date *
//                     </label>
//                     <input
//                       type="date"
//                       id="date"
//                       name="date"
//                       value={formData.date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="time" className="block text-gray-700 font-semibold mb-2 font-body">
//                       Time *
//                     </label>
//                     <input
//                       type="time"
//                       id="time"
//                       name="time"
//                       value={formData.time}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
//                     />
//                   </div>
//                 </div>

//                 {/* Number of Guests */}
//                 <div>
//                   <label htmlFor="guests" className="block text-gray-700 font-semibold mb-2 font-body">
//                     Number of Guests *
//                   </label>
//                   <select
//                     id="guests"
//                     name="guests"
//                     value={formData.guests}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 font-body"
//                   >
//                     {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
//                       <option key={num} value={num}>
//                         {num} {num === 1 ? 'Guest' : 'Guests'}
//                       </option>
//                     ))}
//                     <option value="10+">More than 10 guests</option>
//                   </select>
//                 </div>

//                 {/* Special Requests */}
//                 <div>
//                   <label htmlFor="message" className="block text-gray-700 font-semibold mb-2 font-body">
//                     Special Requests (Optional)
//                   </label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     rows="4"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none font-body"
//                     placeholder="Any dietary preferences, allergies, or special occasions?"
//                   ></textarea>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
//                 >
//                   Submit Reservation Request
//                 </button>
//               </form>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Call for Instant Booking */}
//             <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-xl p-6 text-center text-white">
//               <div className="text-5xl mb-4">📞</div>
//               <h3 className="text-xl font-bold mb-2 font-display">
//                 Call for Instant Booking
//               </h3>
//               <p className="text-blue-100 mb-4 text-sm font-body">
//                 Speak directly with our team for immediate reservations
//               </p>
//               <a
//                 href={`tel:${restaurantInfo.phone}`}
//                 className="block bg-white text-primary hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
//               >
//                 Call Now: {restaurantInfo.phone}
//               </a>
//             </div>

//             {/* Get Directions */}
//             <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
//               <div className="text-5xl mb-4">📍</div>
//               <h3 className="text-xl font-bold mb-2 text-gray-900 font-display">
//                 Get Directions
//               </h3>
//               <p className="text-gray-600 mb-4 text-sm font-body">
//                 Find your way to us easily with Google Maps
//               </p>
//               <a
//                 href={restaurantInfo.googleMapsLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="block bg-primary hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
//               >
//                 Open in Maps
//               </a>
//             </div>

//             {/* Reservation Policy */}
//             <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-md p-6 border border-orange-100">
//               <h3 className="text-lg font-bold text-gray-900 mb-3 font-display">
//                 Reservation Policy
//               </h3>
//               <ul className="space-y-2 text-sm text-gray-600 font-body">
//                 <li className="flex items-start">
//                   <span className="text-accent mr-2">•</span>
//                   <span>Reservations recommended for groups of 6 or more</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-accent mr-2">•</span>
//                   <span>We will call you to confirm your booking within 2 hours</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-accent mr-2">•</span>
//                   <span>Please arrive 10 minutes before your reservation time</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-accent mr-2">•</span>
//                   <span>For same-day bookings, please call us directly</span>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ReservationForm;
