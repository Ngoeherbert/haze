import { featuredProducts } from "../assets/assets";
import SectionHeader from "../components/SectionHeader";
import ScrollReveal from "../components/ScrollReveal";

const ProductCard = ({ product }) => {
  const discount = Math.round(
    (1 - product.price / product.originalPrice) * 100,
  );

  return (
    <div className="group">
      <div className="relative w-full aspect-square bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-3.5 left-3.5 bg-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full">
          {discount}% OFF
        </span>
      </div>
      <div className="mt-3.5">
        <h3 className="text-sm font-medium text-zinc-800 truncate">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm font-bold text-black">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-zinc-400 line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
          <span className="text-xs font-semibold text-emerald-600">
            Save ${(product.originalPrice - product.price).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

const DealsPage = () => {
  const deals = featuredProducts.filter(
    (p) => p.originalPrice > p.price,
  );

  return (
    <section className="w-full py-20 px-auto">
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader
          title="Deals"
          subtitle="Limited-time offers on our most-loved products."
        />
      </div>

      <div className="mt-12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {deals.map((product, i) => (
          <ScrollReveal key={product.id} delay={i * 0.05}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default DealsPage;
