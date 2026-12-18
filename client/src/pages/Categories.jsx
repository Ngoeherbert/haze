import { Link } from "react-router-dom";
import { brandInfo, categories } from "../assets/assets";
import SectionHeader from "../components/SectionHeader";
import ScrollReveal from "../components/ScrollReveal";

const CategoriesPage = () => {
  return (
    <section className="w-full py-20 px-auto">
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader
          title="Categories"
          subtitle={`Explore ${categories.length} curated collections.`}
        />
      </div>

      <div className="mt-12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <ScrollReveal key={cat.id} delay={i * 0.08}>
            <Link
              to={`/category/${cat.id}`}
              className="group block rounded-2xl overflow-hidden border border-gray-200/80 bg-white"
            >
              <div className="relative w-full h-48 bg-surface overflow-hidden flex items-center justify-center p-6">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-semibold text-white">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/80 mt-1">
                    {cat.description}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <p className="mt-12 text-center text-xs text-zinc-500">
        {brandInfo.tagline}
      </p>
    </section>
  );
};

export default CategoriesPage;
