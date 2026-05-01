import React, { useState, useEffect } from 'react';
import { Anchor, Facebook, Instagram, Twitter, UtensilsCrossed } from "lucide-react";

// --- STATIC DATA FOR ICONS ---
const socialLinks = [
  { 
    name: "Facebook", 
    url: "#", 
    icon: <Facebook className="w-5 h-5" /> 
  },
  { 
    name: "Instagram", 
    url: "#", 
    icon: <Instagram className="w-5 h-5" /> 
  },
  { 
    name: "Twitter", 
    url: "#", 
    icon: <Twitter className="w-5 h-5" /> 
  },
  { 
    name: "Zomato", 
    url: "#", 
    icon: <UtensilsCrossed className="w-5 h-5" /> 
  }
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // --- FETCH DYNAMIC RESTAURANT INFO ---
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  
  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/info/');
        if (response.ok) {
          const data = await response.json();
          if (data.length > 0) setRestaurantInfo(data[0]);
        }
      } catch (err) {
        console.error("Failed to fetch footer info:", err);
      }
    };
    fetchInfo();
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Specials', href: '#specials' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // While data is loading, you can return a simplified footer or just null 
  // to avoid layout shifts or undefined errors.
  if (!restaurantInfo) {
    return (
      <footer className="bg-gray-900 text-white py-16 md:py-20 text-center min-h-[300px] flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading Footer...</div>
      </footer>
    );
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative wave at top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-[40px] md:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
            className="text-white opacity-10"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">

          {/* About Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-lg">
                <div className=" rounded-xl group-hover:bg-blue-100 transition-colors">
                <Anchor className="w-7 h-7 text-white" />
              </div>
              </div>
              <h3 className="text-2xl font-bold font-display text-white">
                {restaurantInfo.name}
              </h3>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed font-body text-lg">
              {restaurantInfo.tagline}
            </p>
            <p className="text-gray-400 text-sm font-body leading-relaxed max-w-md">
              Experience the authentic taste of coastal Maharashtra at Mumbai's favorite seafood destination. Fresh catches, traditional recipes, and warm hospitality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 font-display text-white flex items-center">
              <span className="w-1 h-6 bg-accent rounded mr-3"></span>
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-400 hover:text-accent transition-colors duration-200 font-body inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-accent transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 font-display text-white flex items-center">
              <span className="w-1 h-6 bg-accent rounded mr-3"></span>
              Get In Touch
            </h4>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/20 p-2 rounded-lg mt-1 flex-shrink-0">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Phone</p>
                  <a
                    href={`tel:${restaurantInfo.phone}`}
                    className="text-gray-300 hover:text-accent transition-colors duration-200 font-body break-words"
                  >
                    {restaurantInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary/20 p-2 rounded-lg mt-1 flex-shrink-0">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Hours</p>
                  <p className="text-gray-300 font-body text-sm">{restaurantInfo.timings}</p>
                  {/* Pulls timings directly from Django! */}
                  {/* <p className="text-gray-400 font-body text-sm">{restaurantInfo.timings}</p> */}
                </div>
              </div>
            </div>
          </div>

          {/* Social Media - Centered Below */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 lg:col-start-2 flex flex-col items-center justify-center">
            <h4 className="text-lg font-bold mb-6 font-display text-white flex items-center">
              <span className="w-1 h-6 bg-accent rounded mr-3"></span>
              Follow Us
            </h4>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="bg-gray-800 hover:bg-primary p-3 rounded-lg text-2xl hover:scale-110 transform transition-all duration-200 shadow-lg hover:shadow-primary/50"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm font-body text-center md:text-left">
            © {currentYear} {restaurantInfo.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-200 font-body">
              Privacy Policy
            </a>
            <span className="text-gray-600">•</span>
            <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-200 font-body">
              Terms of Service
            </a>
            <span className="text-gray-600">•</span>
            <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-200 font-body">
              Sitemap
            </a>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={(e) => scrollToSection(e, '#home')}
          className="fixed bottom-8 right-8 bg-accent hover:bg-orange-600 text-white p-4 rounded-2xl shadow-2xl hover:shadow-accent/50 transform hover:scale-110 transition-all duration-200 items-center justify-center group hidden lg:flex z-50"
          aria-label="Back to top"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-y-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;