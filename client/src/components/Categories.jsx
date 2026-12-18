import { Link } from "react-router-dom";
import { brandInfo, categories } from "../assets/assets";
import SectionHeader from "./SectionHeader";
import ScrollReveal from "./ScrollReveal";

const Categories = () => {
  return (
    <section id="categories" className="w-full py-20 px-auto">
      {/* Section Header */}
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader title="Browse by Category" subtitle={brandInfo.tagline} />
      </div>

      {/* 5-Column Category Grid (183px width x 195px image height) */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {categories.map((cat, i) => (
          <ScrollReveal key={cat.id} delay={i * 0.08}>
            <Link
              to={`/category/${cat.id}`}
              className="group block w-[183px] cursor-pointer"
            >
            <div className="w-[183px] h-[195px] bg-surface rounded-2xl overflow-hidden flex items-center justify-center p-5 group-hover:bg-gray-200/70 transition">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
              />
            </div>

            <h3 className="mt-3.5 text-sm font-semibold text-black group-hover:text-brand transition">
              {cat.name}
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">{cat.description}</p>
          </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Categories;
