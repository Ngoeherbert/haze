import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useNavigate, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Banner from "./components/banner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import CategoriesPage from "./pages/Categories";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import DealsPage from "./pages/Deals";
import NotFound from "./pages/NotFound";

const StoreLayout = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col">
      <Banner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// Wraps Auth to navigate after successful sign-in/sign-up.
const AuthRoute = ({ mode }) => {
  const navigate = useNavigate();
  return <Auth initialMode={mode} onSuccess={() => navigate("/dashboard")} />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Toaster richColors position="bottom-right" />
      <Routes>
        {/* Full-screen Auth Routes (no Banner/Navbar/Footer) */}
        <Route path="/auth/login" element={<AuthRoute mode="signin" />} />
        <Route path="/auth/signup" element={<AuthRoute mode="signup" />} />

        {/* Storefront Routes with Banner, Navbar, and Footer */}
        <Route element={<StoreLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
