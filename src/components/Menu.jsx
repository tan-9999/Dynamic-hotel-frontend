import React, { useState, useEffect } from 'react';

const Menu = () => {
  const [menuData, setMenuData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        
        // 1. Fetch Categories
        const catResponse = await fetch('http://localhost:8000/api/categories/');
        if (!catResponse.ok) throw new Error('Failed to fetch categories');
        const catData = await catResponse.json();
        
        const categoryNames = catData.map(c => c.name);
        setCategories(categoryNames);
        if (categoryNames.length > 0) {
          setActiveCategory(categoryNames[0]);
        }

        // 2. Fetch Menu Items
        const menuResponse = await fetch('http://localhost:8000/api/menu/');
        if (!menuResponse.ok) throw new Error('Failed to fetch menu items');
        const mData = await menuResponse.json();
        
        setMenuData(mData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  const filteredMenu = menuData.filter(
    (item) => item.category_names && item.category_names.includes(activeCategory)
  );

  // PERFORMANCE FIX: Skeleton menu cards
  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-10 w-48 bg-gray-200 animate-pulse rounded mx-auto mb-4"></div>
            <div className="h-6 w-96 bg-gray-200 animate-pulse rounded mx-auto"></div>
          </div>
          <div className="flex justify-center gap-3 mb-12">
            {[1, 2, 3, 4].map(i => (
               <div key={i} className="h-12 w-32 bg-gray-200 animate-pulse rounded-lg"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-32 bg-gray-100 animate-pulse rounded-lg border border-gray-200"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 md:py-20 bg-white text-center">
        <p className="text-red-600 text-xl font-semibold">Error: {error}</p>
        <p className="text-gray-500">Please make sure the Django backend is running.</p>
      </section>
    );
  }

  return (
    <section id="menu" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-body">
            Explore our extensive collection of authentic coastal delicacies
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMenu.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
            >
              <div className="flex justify-between items-start mb-3">
                
                {item.image && (
                  <div className="mr-4 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      loading="lazy" // PERFORMANCE FIX: Lazy Load
                      className="w-20 h-20 object-cover rounded-lg shadow-sm"
                    />
                  </div>
                )}

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-body">
                    {item.description}
                  </p>
                </div>
                
                <span
                  className={`ml-4 flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center ${
                    item.is_veg
                      ? 'border-green-600'
                      : 'border-red-600'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${
                    item.is_veg ? 'bg-green-600' : 'bg-red-600'
                  }`}></span>
                </span>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-primary">
                  {item.price}
                </span>
                {item.is_popular && (
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded">
                    Popular
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;