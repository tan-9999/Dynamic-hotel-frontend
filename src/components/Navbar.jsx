import React, { useState, useEffect } from 'react';
import { Anchor } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [restaurantName, setRestaurantName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch the restaurant name dynamically from Django
  useEffect(() => {
    const fetchInfo = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/api/info/');
        if (response.ok) {
          const data = await response.json();
          if (data.length > 0) {
            setRestaurantName(data[0].name);
          }
        }
      } catch (err) {
        console.error("Failed to fetch navbar info:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  const navLinks = [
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
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-3 group">
              {/* Icon Container */}
              <div className="p-2.5 rounded-xl group-hover:bg-blue-100 transition-colors">
                <Anchor className="w-7 h-7 text-primary" />
              </div>

              {/* Dynamic Text with Skeleton Loader */}
              {loading ? (
                <div className="h-6 w-48 bg-gray-200 animate-pulse rounded"></div>
              ) : (
                <span className="text-xl md:text-2xl font-bold text-primary font-display">
                  {restaurantName || 'Coastal Restaurant'} {/* Fallback if no name is set */}
                </span>
              )}
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-700 hover:text-primary transition-colors duration-200 font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={(e) => scrollToSection(e, '#reservation')}
              className="bg-accent hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200"
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2 bg-white shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={(e) => scrollToSection(e, '#reservation')}
            className="block px-3 py-2 text-center bg-accent hover:bg-orange-600 text-white font-semibold rounded-md transition-colors duration-200"
          >
            Reserve Table
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;