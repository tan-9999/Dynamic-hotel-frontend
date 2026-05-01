import { 
  Facebook, 
  Instagram, 
  Twitter, 
  UtensilsCrossed, 
  Fish, 
  Anchor, 
  Users, 
  Truck 
} from "lucide-react";

// Restaurant Data - All dummy data centralized
export const restaurantInfo = {
  name: "Coastal Restaurant",
  tagline: "Authentic Coastal Flavors in Mumbai",
  rating: 4.0,
  totalReviews: 1010,
  phone: "+91 80874 -----",
  address: "Shop No. 12, Ocean Breeze Plaza, Opp. Palm Beach Garden, Marine Lines, Mumbai, Maharashtra 400020",
  plusCode: "8X2P+5M Marine Lines, Mumbai",
  timings: "Open daily - Closes at 12:00 AM",
  googleMapsLink: "https://maps.google.com/"
};

export const highlights = [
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

export const popularDishes = [
  {
    id: 1,
    name: "Surmai Fish Thali",
    description: "Grilled kingfish with rice, sol kadhi, papad, pickle & salad",
    price: "₹450",
    image: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg",
    isPopular: true,
    isVeg: false
  },
  {
    id: 2,
    name: "Prawns Thali",
    description: "Prawns curry with rice, solkadhi, fried fish, papad & sides",
    price: "₹480",
    image: "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg",
    isPopular: true,
    isVeg: false
  },
  {
    id: 3,
    name: "Neer Dosa",
    description: "Soft, paper-thin rice crepes served with coconut chutney",
    price: "₹120",
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
    isPopular: true,
    isVeg: true
  },
  {
    id: 4,
    name: "Stuffed Bombil",
    description: "Bombay duck stuffed with spicy masala, fried to golden perfection",
    price: "₹380",
    image: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
    isPopular: true,
    isVeg: false
  }
];

export const menuData = [
  // Seafood Thali
  {
    id: 1,
    category: "Seafood Thali",
    name: "Surmai Fish Thali",
    description: "Grilled kingfish with rice, sol kadhi, papad, pickle & salad",
    price: "₹450",
    isVeg: false
  },
  {
    id: 2,
    category: "Seafood Thali",
    name: "Prawns Thali",
    description: "Prawns curry with rice, solkadhi, fried fish, papad & sides",
    price: "₹480",
    isVeg: false
  },
  {
    id: 3,
    category: "Seafood Thali",
    name: "Pomfret Thali",
    description: "Fried pomfret with traditional Coastal sides",
    price: "₹520",
    isVeg: false
  },
  {
    id: 4,
    category: "Seafood Thali",
    name: "Crab Thali",
    description: "Fresh crab curry with rice and coastal accompaniments",
    price: "₹550",
    isVeg: false
  },
  {
    id: 5,
    category: "Seafood Thali",
    name: "Veg Thali",
    description: "Mix veg curry, dal, rice, chapati, papad & pickle",
    price: "₹280",
    isVeg: true
  },
  
  // Starters
  {
    id: 6,
    category: "Starters",
    name: "Bombil Fry",
    description: "Crispy fried Bombay duck with lemon and chili",
    price: "₹320",
    isVeg: false
  },
  {
    id: 7,
    category: "Starters",
    name: "Prawns Koliwada",
    description: "Spicy fried prawns in Koliwada style",
    price: "₹380",
    isVeg: false
  },
  {
    id: 8,
    category: "Starters",
    name: "Squid Fry",
    description: "Tender squid rings marinated and fried",
    price: "₹340",
    isVeg: false
  },
  {
    id: 9,
    category: "Starters",
    name: "Sol Kadhi",
    description: "Traditional kokum drink with coconut milk",
    price: "₹80",
    isVeg: true
  },
  
  // Main Course
  {
    id: 10,
    category: "Main Course",
    name: "Tisrya Masala",
    description: "Clams cooked in spicy Coastal gravy",
    price: "₹280",
    isVeg: false
  },
  {
    id: 11,
    category: "Main Course",
    name: "Chicken Coastal",
    description: "Tender chicken in authentic Coastal curry",
    price: "₹320",
    isVeg: false
  },
  {
    id: 12,
    category: "Main Course",
    name: "Mutton Kombdi Vade",
    description: "Spicy mutton curry with fluffy fried bread",
    price: "₹420",
    isVeg: false
  },
  {
    id: 13,
    category: "Main Course",
    name: "Veg Kolhapuri",
    description: "Mixed vegetables in spicy Kolhapuri gravy",
    price: "₹220",
    isVeg: true
  },
  
  // Breads & Sides
  {
    id: 14,
    category: "Breads & Sides",
    name: "Neer Dosa",
    description: "Soft rice crepes, perfect with any curry",
    price: "₹120",
    isVeg: true
  },
  {
    id: 15,
    category: "Breads & Sides",
    name: "Amboli",
    description: "Fermented rice pancakes",
    price: "₹100",
    isVeg: true
  },
  {
    id: 16,
    category: "Breads & Sides",
    name: "Vade",
    description: "Fluffy fried bread, pair with curries",
    price: "₹80",
    isVeg: true
  },
  {
    id: 17,
    category: "Breads & Sides",
    name: "Steamed Rice",
    description: "Unlimited steamed rice",
    price: "₹60",
    isVeg: true
  },
  
  // Desserts
  {
    id: 18,
    category: "Desserts",
    name: "Modak",
    description: "Sweet dumplings filled with coconut and jaggery",
    price: "₹120",
    isVeg: true
  },
  {
    id: 19,
    category: "Desserts",
    name: "Coastal Kheer",
    description: "Creamy rice pudding with cardamom",
    price: "₹100",
    isVeg: true
  },
  {
    id: 20,
    category: "Desserts",
    name: "Puran Poli",
    description: "Sweet flatbread stuffed with lentils and jaggery",
    price: "₹140",
    isVeg: true
  }
];

export const categories = [
  "Seafood Thali",
  "Starters",
  "Main Course",
  "Breads & Sides",
  "Desserts"
];

export const specials = [
  {
    id: 1,
    title: "Weekend Coastal Feast",
    description: "Special weekend menu with fresh catch and live music",
    cta: "Available Sat-Sun"
  },
  {
    id: 2,
    title: "Group Bookings & Parties",
    description: "Host your celebrations with custom menus for groups of 10+",
    cta: "Call for Details"
  }
];

export const reviews = [
  {
    id: 1,
    name: "Raj Kumar",
    rating: 5,
    text: "Food is very good, service is nice, staff are very kind. The thali was absolutely delicious!",
    isLocalGuide: true,
    date: "1 weeks ago"
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 4,
    text: "Yummy seafood, many varieties and options to choose from. The ambience is great for family dinners. Will definitely visit again.",
    isLocalGuide: false,
    date: "3 month ago"
  },
  {
    id: 3,
    name: "Amit Patil",
    rating: 5,
    text: "Nice ambience and comfortable seating. Perfect for group gatherings. The prawns curry was outstanding and the service was prompt.",
    isLocalGuide: true,
    date: "2 weeks ago"
  },
  {
    id: 4,
    name: "Sneha Deshpande",
    rating: 4,
    text: "Authentic Coastal flavors! The fish thali reminds me of coastal Maharashtra. Great value for money and generous portions.",
    isLocalGuide: false,
    date: "1 week ago"
  },
  {
    id: 5,
    name: "Vikram Singh",
    rating: 5,
    text: "Best coastal restaurant in Mumbai! Fresh seafood, amazing taste, and excellent hospitality. The neer dosa is a must-try.",
    isLocalGuide: true,
    date: "1 months ago"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg",
    alt: "Seafood Thali"
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg",
    alt: "Fresh Prawns"
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
    alt: "Fried Fish"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
    alt: "Neer Dosa"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg",
    alt: "Restaurant Ambience"
  },
  {
    id: 6,
    url: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
    alt: "Seafood Platter"
  },
  {
    id: 7,
    url: "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
    alt: "Coastal Dining"
  },
  {
    id: 8,
    url: "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg",
    alt: "Family Dining Area"
  }
];

export const openingHours = [
  { day: "Monday", hours: "11:00 AM - 12:00 AM" },
  { day: "Tuesday", hours: "11:00 AM - 12:00 AM" },
  { day: "Wednesday", hours: "11:00 AM - 12:00 AM" },
  { day: "Thursday", hours: "11:00 AM - 12:00 AM" },
  { day: "Friday", hours: "11:00 AM - 12:00 AM" },
  { day: "Saturday", hours: "11:00 AM - 12:00 AM" },
  { day: "Sunday", hours: "11:00 AM - 12:00 AM" }
];

export const socialLinks = [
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
