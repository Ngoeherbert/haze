import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import ScrollReveal from "./ScrollReveal";
import Icon from "./Icon";

const ProductShowcaseSection = ({
  title,
  subtitle,
  products,
  viewAllLink = "/shop",
  viewAllLabel = "View All",
  customBadge,
}) => {
  if (!products || products.length === 0) return null;

  return (
    <section className="w-full py-16 px-auto">
      <div className="max-w-6xl mx-auto">
        {/* Section Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1.5 text-sm text-zinc-500">{subtitle}</p>
            )}
          </div>

          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 hover:text-black transition group"
            >
              <span>{viewAllLabel}</span>
              <Icon
                name="arrow-right"
                size={14}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          )}
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {products.slice(0, 4).map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.05}>
              <ProductCard product={product} customBadge={customBadge} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcaseSection;
