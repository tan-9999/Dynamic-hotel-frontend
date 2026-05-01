import { useState, useEffect } from 'react';

const MenuComponent = () => {
  // 1. Set up state to hold the API data
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. Fetch data when component loads
  useEffect(() => {
    fetch('http://localhost:8000/api/menu/')
      .then(response => response.json())
      .then(data => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch(error => console.error("Error fetching menu:", error));
  }, []);

  if (loading) return <p>Loading menu...</p>;

  // 3. Render the fetched data
  return (
    <div className="menu-grid">
      {menuItems.map(item => (
        <div key={item.id} className="menu-card">
          {/* Note: Django will pass the full local URL for images automatically */}
          {item.image && <img src={item.image} alt={item.name} />}
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <p className="price">{item.price}</p>
          {item.is_veg && <span className="veg-badge">Veg</span>}
        </div>
      ))}
    </div>
  );
};

export default MenuComponent;