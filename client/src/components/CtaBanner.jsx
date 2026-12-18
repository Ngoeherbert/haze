import { motion } from "motion/react";

const CtaBanner = () => {
  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-42 px-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col md:flex-row items-center max-md:text-center justify-center md:justify-between max-w-6xl mx-auto border border-black/10 rounded-2xl p-10 md:p-16"
      >
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-[42px]/14 tracking-tighter max-w-lg font-medium"
        >
          Ready to upgrade your shopping?
        </motion.h2>

        <motion.button
          type="button"
          onClick={scrollToShop}
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mt-8 bg-black text-white px-6 py-3.5 rounded-lg hover:bg-black/90 transition-colors"
        >
          Start Shopping Now
        </motion.button>
      </motion.div>
    </section>
  );
};

export default CtaBanner;
