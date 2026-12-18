import { useState } from "react";
import { brandInfo, categories, featuredProducts } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import SectionHeader from "../components/SectionHeader";
import ScrollReveal from "../components/ScrollReveal";

const ProductCard = ({ product }) => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();
  const isWishlisted = wishlist.some((w) => w.id === product.id);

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
              isWishlisted
                ? "text-brand"
                : "text-zinc-600 hover:text-brand"
            }`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
            className="size-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-600 hover:text-black transition"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-3.5">
        <h3 className="text-sm font-medium text-zinc-800 truncate">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mt-1">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-zinc-500">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-bold text-black">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-zinc-400 line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? featuredProducts
      : featuredProducts.filter((p) => p.category === activeCategory);

  return (
    <section id="shop" className="w-full py-20 px-auto">
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader
          title="Shop"
          subtitle={`Browse ${featuredProducts.length} curated products across every category.`}
        />
      </div>

      {/* Category Filter */}
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
            activeCategory === "all"
              ? "bg-black text-white"
              : "bg-surface text-zinc-700 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              activeCategory === cat.id
                ? "bg-black text-white"
                : "bg-surface text-zinc-700 hover:bg-gray-200"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="mt-12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {filtered.map((product, i) => (
          <ScrollReveal key={product.id} delay={i * 0.05}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>

      <p className="mt-14 text-center text-xs text-zinc-500">
        {brandInfo.tagline}
      </p>
    </section>
  );
};

export default Shop;
