import { motion } from "motion/react";
import { heroData } from "../assets/assets";

const Hero = () => {
  return (
    <section className="relative w-full h-[500px] md:h-[580px] overflow-hidden">
      {/* Background Image */}
      <motion.img
        initial={{ filter: "blur(8px) brightness(0.9)", scale: 1.03 }}
        animate={{ filter: "blur(0px) brightness(0.9)", scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        src={heroData.image}
        alt="Hero Section Image"
        className="w-full h-full object-cover md:h-auto absolute inset-0 brightness-90"
      />

      {/* Content aligned with px-auto */}
      <div className="relative z-10 h-full px-auto pb-14 md:pb-20 flex flex-col justify-end text-white">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-5xl md:text-[64px]/18 font-bold tracking-tighter whitespace-pre-line"
        >
          {heroData.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-base/7 max-w-md mt-4"
        >
          {heroData.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2 font-medium mt-4">
          <motion.a
            initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            href="#shop"
            className="px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors"
          >
            {heroData.primaryBtn}
          </motion.a>

          <motion.a
            initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: "easeOut" }}
            href="#demo"
            className="px-6 py-3 border border-white/30 bg-white/3 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors"
          >
            {heroData.secondaryBtn}
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
