import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import PopularDishes from './components/PopularDishes';
import Menu from './components/Menu';
import Specials from './components/Specials';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import LocationSection from './components/LocationSection';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <Highlights />
      <PopularDishes />
      <Menu />
      <Specials />
      <Reviews />
      <Gallery />
      {/* <LocationSection /> */}
      <ReservationForm />
      <Footer />
    </div>
  );
}

export default App
