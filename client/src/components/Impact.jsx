import { motion } from "motion/react";
import { brandInfo, impactStats } from "../assets/assets";
import SectionHeader from "./SectionHeader";

const Impact = () => {
  return (
    <section className="w-full py-20 px-auto">
      {/* Standardized Section Header */}
      <SectionHeader title="Our Impact" subtitle={brandInfo.tagline} />

      {/* 3-Column Metric Cards */}
      <div className="grid md:grid-cols-3 gap-6 rounded-xl mt-16 max-w-6xl mx-auto">
        {impactStats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            className="text-center p-14 border border-black/10 rounded-xl"
          >
            <h3 className="text-4xl font-medium">{stat.value}</h3>
            <p className="text-base font-medium mt-2">{stat.label}</p>
            <p className="text-sm text-black/50 mt-2">{stat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Impact;
