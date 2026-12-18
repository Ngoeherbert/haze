import { Toaster } from "sonner";
import Banner from "./components/banner";
// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import Categories from './components/Categories';
// import FeaturedProducts from './components/FeaturedProducts';
// import Features from './components/Features';
// import Testimonials from './components/Testimonials';
// import Impact from './components/Impact';
// import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen w-full bg-white text-neutral-900">
      <Toaster richColors position="bottom-right" />
      <Banner />
      {/* Uncomment each component below as you create them */}
      {/* <Navbar /> */}
      {/* <Hero /> */}
      {/* <Categories /> */}
      {/* <FeaturedProducts /> */}
      {/* <Features /> */}
      {/* <Testimonials /> */}
      {/* <Impact /> */}
      {/* <Footer /> */}
    </div>
  );
};

export default App;
