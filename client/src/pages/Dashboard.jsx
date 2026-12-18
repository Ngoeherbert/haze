import { Link } from "react-router-dom";
import { brandInfo } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import SectionHeader from "../components/SectionHeader";
import ScrollReveal from "../components/ScrollReveal";

const Dashboard = () => {
  const { cart, wishlist, removeFromCart } = useShopStore();

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section className="w-full py-20 px-auto">
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader
          title="Dashboard"
          subtitle={`Manage your account, cart and saved items. ${brandInfo.name}`}
        />
      </div>

      {/* Stats */}
      <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Items in cart", value: cartCount },
          { label: "Cart total", value: `$${cartTotal.toFixed(2)}` },
          { label: "Wishlist", value: wishlist.length },
        ].map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.1}>
            <div className="p-6 rounded-xl border border-gray-200/80 bg-white text-center">
              <div className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                {stat.label}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Cart */}
      <div className="mt-16 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold tracking-tight text-black">
          Your Cart
        </h2>

        {cart.length === 0 ? (
          <div className="mt-6 p-10 rounded-xl border border-dashed border-gray-300 bg-white text-center">
            <p className="text-sm text-zinc-500">Your cart is empty.</p>
            <Link
              to="/shop"
              className="mt-4 inline-block bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:bg-zinc-800 transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-gray-200/80 rounded-xl border border-gray-200/80 bg-white">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-16 rounded-lg object-contain bg-surface p-1 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-black truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Qty {item.qty} · ${item.price.toFixed(2)} each
                  </p>
                </div>
                <span className="text-sm font-bold text-black">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                  className="text-zinc-400 hover:text-brand transition"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wishlist */}
      <div className="mt-16 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold tracking-tight text-black">
          Wishlist
        </h2>

        {wishlist.length === 0 ? (
          <div className="mt-6 p-10 rounded-xl border border-dashed border-gray-300 bg-white text-center">
            <p className="text-sm text-zinc-500">
              Your wishlist is empty. Save items you love.
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-block bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:bg-zinc-800 transition"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.05}>
                <div className="group">
                  <div className="relative w-full aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="mt-3.5">
                    <p className="text-sm font-medium text-zinc-800 truncate">
                      {product.name}
                    </p>
                    <p className="text-sm font-bold text-black mt-1">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
