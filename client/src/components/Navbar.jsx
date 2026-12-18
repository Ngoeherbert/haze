import { Link, NavLink } from "react-router-dom";
import { brandInfo, navLinks } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import Icon from "./Icon";

const Navbar = () => {
  const { cart } = useShopStore();
  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const linkClass = ({ isActive }) =>
    `transition hover:text-black ${
      isActive ? "text-black font-semibold" : "text-zinc-600"
    }`;

  return (
    <header className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-black/5 px-auto">
      <div className="h-16 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          {brandInfo.logo ? (
            <img
              src={brandInfo.logo}
              alt={brandInfo.name}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <>
              <span className="bg-brand text-white font-bold text-sm px-2 py-1 rounded-md leading-none">
                {brandInfo.badgeText}
              </span>
              <span className="text-xl font-bold tracking-tight text-black">
                {brandInfo.name}
              </span>
            </>
          )}
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.id} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Bag, Login, Dashboard */}
        <div className="flex items-center gap-6">
          <Link
            to="/shop"
            aria-label="Shopping Bag"
            className="relative text-zinc-800 hover:text-black transition"
          >
            <Icon name="cart" size={20} className="shrink-0" />

            {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold size-4.5 rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </Link>

          <Link
            to="/auth/login"
            className="text-sm font-medium text-zinc-800 hover:text-black transition"
          >
            Login
          </Link>

          <Link
            to="/dashboard"
            className="bg-black text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-zinc-800 transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
