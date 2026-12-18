import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { brandInfo, categories, featuredProducts } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import ScrollReveal from "../components/ScrollReveal";
import Icon from "../components/Icon";

const ProductCard = ({ product }) => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();
  const isWishlisted = wishlist.some((w) => w.id === product.id);
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="group w-full">
      <div className="relative w-full aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
        />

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
            className={`size-8 rounded-full bg-white shadow-sm flex items-center justify-center transition ${
              isWishlisted ? "text-brand" : "text-zinc-600 hover:text-brand"
            }`}
          >
            <Icon
              name={isWishlisted ? "heart-fill" : "heart"}
              size={15}
              className="shrink-0"
            />
          </button>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
            className="size-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-600 hover:text-black transition"
          >
            <Icon name="cart" size={15} className="shrink-0" />
          </button>
        </div>
      </div>

      <div className="mt-3.5">
        <h3 className="text-sm font-medium text-zinc-800 truncate">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mt-1">
          <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                name="star"
                size={13}
                className={
                  i < Math.round(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-zinc-300 shrink-0"
                }
              />
            ))}
          </div>
          <span className="text-xs text-zinc-500">
            {product.rating.toFixed(1)} ({product.reviewsCount})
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

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach((cat) => {
      counts[cat.id] = featuredProducts.filter(
        (p) => p.category === cat.id,
      ).length;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    return featuredProducts
      .filter((p) => {
        const matchesCat =
          activeCategory === "all" || p.category === activeCategory;
        const matchesPrice = p.price <= maxPrice;
        const matchesSearch = p.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        return matchesCat && matchesPrice && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [activeCategory, maxPrice, searchQuery, sortBy]);

  return (
    <section id="shop" className="w-full max-w-6xl mx-auto px-6 py-12">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-3"
      >
        <Link to="/" className="hover:text-zinc-800 transition">
          Home
        </Link>
        <Icon name="arrow-right" size={13} />
        <span className="text-zinc-800 font-semibold">Products</span>
      </nav>

      {/* Top Header + Search & Sort */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black">
            All Products
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}{" "}
            found
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Icon name="search" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-zinc-400 transition"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-full sm:w-40 bg-white border border-zinc-200 rounded-xl pl-4 pr-10 py-2 text-sm text-zinc-800 focus:outline-none focus:border-zinc-400 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <Icon name="arrow-down" size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Sidebar + Products Grid */}
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Left Filter Sidebar */}
        <aside className="w-full lg:w-56 shrink-0 space-y-8">
          {/* Category Filter */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              CATEGORY
            </h2>
            <ul className="space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition ${
                    activeCategory === "all"
                      ? "bg-black text-white font-medium"
                      : "text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  <span>All Products</span>
                </button>
              </li>

              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition ${
                        isActive
                          ? "bg-black text-white font-medium"
                          : "text-zinc-600 hover:bg-zinc-100"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-xs ${
                          isActive ? "text-white/80" : "text-zinc-400"
                        }`}
                      >
                        {categoryCounts[cat.id] ?? 0}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Max Price Slider */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
              MAX PRICE
            </h2>
            <div className="flex items-center justify-between text-xs font-medium text-zinc-700 mb-2">
              <span>$0</span>
              <span>${maxPrice}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1 w-full">
          {filtered.length === 0 ? (
            <div className="p-12 rounded-2xl border border-dashed border-zinc-200 bg-white text-center">
              <p className="text-sm text-zinc-500">
                No products match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setMaxPrice(1000);
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-semibold text-black underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filtered.map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.05}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mt-16 text-center text-xs text-zinc-500">
        {brandInfo.tagline}
      </p>
    </section>
  );
};

export default Shop;
