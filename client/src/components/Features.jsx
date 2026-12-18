import { brandInfo, features } from "../assets/assets";
import SectionHeader from "./SectionHeader";
import ScrollReveal from "./ScrollReveal";
import Icon from "./Icon";

const featureIcons = {
  quality: "award",
  delivery: "truck",
  payments: "shield",
  returns: "refresh",
};

const Features = () => {
  return (
    <section className="w-full py-20 px-auto">
      {/* Section Header */}
      <div className="text-center max-w-lg mx-auto">
        <SectionHeader title="Why shop with us?" subtitle={brandInfo.tagline} />
      </div>

      {/* 2x2 Feature Cards */}
      <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feat, i) => (
          <ScrollReveal key={feat.id} delay={i * 0.1}>
            <div className="flex items-center gap-4 p-5 rounded-xl border border-gray-200/80 bg-white hover:border-gray-300 transition">
              <div className="size-11 rounded-lg bg-surface flex items-center justify-center shrink-0 text-zinc-700">
                <Icon name={featureIcons[feat.id]} size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-black">{feat.title}</h3>
                <p className="text-xs text-zinc-500 mt-1 truncate">
                  {feat.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Features;
