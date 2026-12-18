import { useParams, Link } from "react-router-dom";
import { categories, featuredProducts } from "../assets/assets";
import ScrollReveal from "../components/ScrollReveal";
import Icon from "../components/Icon";
import { useShopStore } from "../store/useShopStore";

const ProductCard = ({ product }) => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();
  const isWishlisted = wishlist.some((w) => w.id === product.id);
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const rating = product.rating ?? 0;

  return (
    <div className="group">
      <div className="relative w-full aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-6">
        <Link
          to={`/product/${product.id}`}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </Link>

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}

        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label="Add to wishlist"
            className={`w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center transition ${
              isWishlisted ? "text-brand" : "text-zinc-600 hover:text-brand"
            }`}
          >
            <Icon
              name={isWishlisted ? "heart-fill" : "heart"}
              size={16}
              className="shrink-0"
            />
          </button>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
            className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-600 hover:text-black transition"
          >
            <Icon name="cart" size={16} className="shrink-0" />
          </button>
        </div>
      </div>

      <div className="mt-3.5">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-zinc-800 hover:text-black truncate transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mt-1">
          <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(5)].map((_, idx) => (
              <Icon
                key={idx}
                name="star"
                size={13}
                className={
                  idx < Math.round(rating)
                    ? "fill-amber-400 text-amber-400 shrink-0"
                    : "text-zinc-300 shrink-0"
                }
              />
            ))}
          </div>
          <span className="text-xs text-zinc-400">
            {rating.toFixed(1)} ({product.reviewsCount ?? 0})
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-bold text-black">
            ${product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-zinc-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const CategoryPage = () => {
  const { id } = useParams();

  const category = categories.find((c) => c.id === id);
  const products = featuredProducts.filter((p) => p.category === id);

  if (!category) {
    return (
      <section className="w-full min-h-[60vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-4xl font-bold tracking-tight text-black">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-black">
          Category not found
        </h1>
        <p className="mt-2 text-sm text-zinc-500 max-w-md">
          The category you are looking for does not exist.
        </p>
        <Link
          to="/shop"
          className="mt-6 px-5 py-2.5 rounded-xl bg-black text-white text-xs font-semibold hover:bg-zinc-800 transition"
        >
          Back to Shop
        </Link>
      </section>
    );
  }

  return (
    <div className="w-full">
      {/* Category Hero Banner */}
      <section className="relative h-72 md:h-96 overflow-hidden bg-black/5 flex items-end">
        <img
          src={category.bannerImage || category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover brightness-80"
        />

        <div className="relative z-10 px-auto pb-10 text-white w-full">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm text-black/50"
          >
            <span className="flex items-center gap-1.5">
              <Link className="hover:text-black transition-colors" to="/">
                Home
              </Link>
              <Icon name="arrow-right" size={14} className="shrink-0" />
            </span>

            <span className="flex items-center gap-1.5">
              <Link className="hover:text-black transition-colors" to="/shop">
                Products
              </Link>
              <Icon name="arrow-right" size={14} className="shrink-0" />
            </span>

            <span className="flex items-center gap-1.5">
              <span className="text-black font-medium line-clamp-1">
                {category.name}
              </span>
            </span>
          </nav>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mt-4">
            {category.name}
          </h1>

          <p className="text-white/70 mt-2 max-w-lg text-base">
            {category.heroDescription || category.description}
          </p>
        </div>
      </section>

      {/* Product Count & Grid */}
      <section className="px-auto py-12">
        <p className="text-sm text-zinc-500 mb-6">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>

        {products.length === 0 ? (
          <div className="p-12 rounded-xl border border-dashed border-gray-300 bg-white text-center">
            <p className="text-sm text-zinc-500">
              No products in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.05}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default CategoryPage;
