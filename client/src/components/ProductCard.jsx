import { Link } from "react-router-dom";
import Icon from "./Icon";
import { useShopStore } from "../store/useShopStore";

const ProductCard = ({ product, customBadge }) => {
  const { wishlist, addToCart, toggleWishlist } = useShopStore();
  const isWishlisted = wishlist.some((w) => w.id === product.id);
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const rating = product.rating ?? 0;
  const displayBadge = customBadge || product.badge;

  return (
    <div className="group w-full">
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

        {displayBadge && (
          <span className="absolute top-3.5 left-3.5 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
            {displayBadge}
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

export default ProductCard;
