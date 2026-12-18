import { brandInfo, featuredProducts } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import SectionHeader from "./SectionHeader";
import ScrollReveal from "./ScrollReveal";
import Icon from "./Icon";

const FeaturedProducts = () => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();

  return (
    <section id="shop" className="w-full py-20 px-auto">
      {/* Section Header */}
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader title="Featured Products" subtitle={brandInfo.tagline} />
      </div>

      {/* Fixed 260px Card Grid (max-w-[850px] keeps it 3 columns on desktop & centers the last 2) */}
      <div className="mt-12 max-w-[850px] mx-auto flex flex-wrap justify-center gap-8">
        {featuredProducts.map((product, i) => {
          const isWishlisted = wishlist.some((w) => w.id === product.id);

          return (
            <ScrollReveal key={product.id} delay={i * 0.08}>
              <div className="group w-[260px]">
                {/* 260px x 260px Image Container */}
                <div className="relative w-[260px] h-[260px] bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                  />

                  {/* Top-Left Badge */}
                  {product.badge && (
                    <span className="absolute top-3.5 left-3.5 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}

                  {/* Top-Right Floating Action Buttons */}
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

                {/* Product Details */}
                <div className="mt-3.5">
                  <h3 className="text-sm font-medium text-zinc-800 truncate">
                    {product.name}
                  </h3>

                  {/* Rating Row */}
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="star"
                          size={13}
                          className="text-amber-400 shrink-0"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-zinc-500">
                      {product.rating} ({product.reviewsCount})
                    </span>
                  </div>

                  {/* Price Row */}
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
            </ScrollReveal>
          );
        })}
      </div>

      {/* Bottom CTA Button */}
      <div className="mt-14 flex justify-center">
        <a
          href="#all-products"
          className="bg-black text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-lg hover:bg-zinc-800 transition"
        >
          View All Products
        </a>
      </div>
    </section>
  );
};

export default FeaturedProducts;
