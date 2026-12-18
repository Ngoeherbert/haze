import { brandInfo, features } from "../assets/assets";
import SectionHeader from "./SectionHeader";
import ScrollReveal from "./ScrollReveal";

const featureSvgs = {
  trophy: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  truck: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  ),
  shield: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  refresh: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  ),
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
              {featureSvgs[feat.icon]}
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
