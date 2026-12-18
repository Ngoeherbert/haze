import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { featuredProducts } from "../assets/assets";
import ScrollReveal from "../components/ScrollReveal";
import Icon from "../components/Icon";
import { useShopStore } from "../store/useShopStore";

const ProductPage = () => {
  const { id } = useParams();
  const { wishlist, addToCart, toggleWishlist } = useShopStore();

  const product = featuredProducts.find((p) => p.id === id);
  const isWishlisted = wishlist.some((w) => w.id === id);
  const hasDiscount =
    product?.originalPrice && product.originalPrice > product.price;
  const rating = product?.rating ?? 0;
  const relatedProducts = featuredProducts.filter(
    (p) => p.category === product?.category && p.id !== id,
  );

  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <section className="w-full min-h-[60vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-4xl font-bold tracking-tight text-black">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-black">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-zinc-500 max-w-md">
          The product you are looking for does not exist.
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
    <div className="w-full max-w-5xl mx-auto px-6 py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-6">
        <Link to="/" className="hover:text-zinc-800 transition">
          Home
        </Link>
        <Icon name="arrow-right" size={13} />
        <Link to="/shop" className="hover:text-zinc-800 transition">
          Products
        </Link>
        <Icon name="arrow-right" size={13} />
        <span className="text-zinc-800 font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Image Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />

            {product.badge && (
              <span className="absolute top-4 left-4 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}

            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Add to wishlist"
                className={`w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center transition ${
                  isWishlisted ? "text-brand" : "text-zinc-600 hover:text-brand"
                }`}
              >
                <Icon
                  name={isWishlisted ? "heart-fill" : "heart"}
                  size={18}
                  className="shrink-0"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCart({ ...product, qty });
                }}
                aria-label="Add to cart"
                className="w-9 h-9 rounded-full bg-black text-white shadow-sm flex items-center justify-center hover:bg-zinc-800 transition"
              >
                <Icon name="cart" size={18} className="shrink-0" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex justify-center gap-4">
            {[1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center overflow-hidden hover:bg-zinc-200 transition"
              >
                <img
                  src={product.image}
                  alt={`Thumbnail ${i}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {product.category}
            </span>
            <h1 className="mt-1 text-3xl md:text-4xl font-bold tracking-tight text-black">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Icon
                    key={idx}
                    name="star"
                    size={14}
                    className={
                      idx < Math.round(rating)
                        ? "fill-amber-400 text-amber-400 shrink-0"
                        : "text-zinc-300 shrink-0"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-zinc-600 font-medium">
                {rating.toFixed(1)} ({product.reviewsCount}) reviews
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="mt-2 flex items-center gap-3">
            <span className="text-2xl font-bold text-black">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-sm text-zinc-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-black mb-3">Description</h2>
            <p className="text-zinc-600 leading-relaxed max-w-2xl">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-xl border border-zinc-200 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 transition"
              >
                <Icon name="minus" size={14} className="shrink-0" />
              </button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-12 h-10 text-center text-sm text-zinc-800 border border-zinc-200 rounded-xl focus:outline-none focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-10 rounded-xl border border-zinc-200 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 transition"
              >
                <Icon name="plus" size={14} className="shrink-0" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart({ ...product, qty });
              }}
              className="flex-1 sm:w-auto px-8 py-4 rounded-xl bg-black text-white font-semibold text-sm hover:bg-zinc-800 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-zinc-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-black">Related Products</h2>
            <Link
              to={`/category/${product.category}`}
              className="text-xs font-semibold text-brand hover:text-brand/80 transition"
            >
              View all {product.category} products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <div className="group w-full">
                  <div className="relative aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-4">
                    <Link
                      to={`/product/${p.id}`}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                      />
                    </Link>

                    {p.badge && (
                      <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-semibold px-2 py-1 rounded-full">
                        {p.badge}
                      </span>
                    )}

                    <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p)}
                        aria-label="Add to wishlist"
                        className={`w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center transition ${
                          wishlist.some((w) => w.id === p.id)
                            ? "text-brand"
                            : "text-zinc-600 hover:text-brand"
                        }`}
                      >
                        <Icon
                          name={wishlist.some((w) => w.id === p.id) ? "heart-fill" : "heart"}
                          size={13}
                          className="shrink-0"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => addToCart(p)}
                        aria-label="Add to cart"
                        className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-600 hover:text-black transition"
                      >
                        <Icon name="cart" size={13} className="shrink-0" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Link to={`/product/${p.id}`}>
                      <h3 className="text-sm font-medium text-zinc-800 truncate">
                        {p.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-sm font-bold text-black">
                        ${p.price.toFixed(2)}
                      </span>
                      {p.originalPrice && p.originalPrice > p.price && (
                        <span className="text-xs text-zinc-400 line-through">
                          ${p.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductPage;
