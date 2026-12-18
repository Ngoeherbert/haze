import { useState } from "react";
import { Link } from "react-router-dom";
import { featuredProducts, promoBanner } from "../assets/assets";
import SectionHeader from "../components/SectionHeader";
import ScrollReveal from "../components/ScrollReveal";
import Icon from "../components/Icon";
import { useShopStore } from "../store/useShopStore";

const DealProductCard = ({ product }) => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();
  const isWishlisted = wishlist.some((w) => w.id === product.id);
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discount = hasDiscount
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;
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

        {discount > 0 && (
          <span className="absolute top-3.5 left-3.5 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
            {discount}% OFF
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
            <>
              <span className="text-xs text-zinc-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="text-xs font-semibold text-emerald-600">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const DealSectionRow = ({ title, subtitle, products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="mt-16 max-w-6xl mx-auto">
      {/* Header with "See more" link to /shop */}
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-black">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 hover:text-black transition shrink-0 group"
        >
          <span>See more</span>
          <Icon
            name="arrow-right"
            size={14}
            className="shrink-0 group-hover:translate-x-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* Single 4-column row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {products.slice(0, 4).map((product, i) => (
          <ScrollReveal key={product.id} delay={i * 0.05}>
            <DealProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

const DealsPage = () => {
  const [copied, setCopied] = useState(false);

  const allDeals = featuredProducts.filter(
    (p) => p.originalPrice && p.originalPrice > p.price,
  );

  // 1. Flash Deals (25% OFF or more)
  const flashDeals = allDeals.filter(
    (p) => Math.round((1 - p.price / p.originalPrice) * 100) >= 25,
  );

  // 2. Top Sales (Ranked by reviewsCount)
  const topSalesDeals = [...allDeals].sort(
    (a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0),
  );

  // 3. New Arrivals (Newest items first)
  const newArrivalDeals = [...allDeals].reverse();

  const handleCopyCode = () => {
    if (!promoBanner?.promoCode) return;
    navigator.clipboard?.writeText(promoBanner.promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full py-20 px-auto">
      {/* Main Header & Promo Code */}
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader
          title="Deals"
          subtitle="Limited-time offers on our most-loved products."
        />

        {promoBanner?.isActive && (
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-surface border border-zinc-200 pl-4 pr-2 py-1.5">
            <span className="text-xs text-zinc-600">
              Extra 10% off with code{" "}
              <strong className="text-black font-semibold">
                {promoBanner.promoCode}
              </strong>
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-semibold hover:bg-zinc-800 transition"
            >
              {copied ? "Copied!" : "Copy Code"}
            </button>
          </div>
        )}
      </div>

      {/* Single-Row Sections */}
      <DealSectionRow
        title="Flash Deals"
        subtitle="Biggest price drops — 25% off or more."
        products={flashDeals}
      />

      <DealSectionRow
        title="Top Sales"
        subtitle="Best-selling favorites at reduced prices."
        products={topSalesDeals}
      />

      <DealSectionRow
        title="New Arrivals"
        subtitle="Introductory discounts on our latest releases."
        products={newArrivalDeals}
      />

      <DealSectionRow
        title="All Deals"
        subtitle="More discounted picks across every category."
        products={allDeals}
      />
    </section>
  );
};

export default DealsPage;
