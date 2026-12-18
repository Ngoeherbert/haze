import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import SectionHeader from "./SectionHeader";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Check your inbox for exclusive offers.");
    setEmail("");
  };

  return (
    <section className="pt-42 px-auto">
      <SectionHeader
        title="Get exclusive offers"
        subtitle="Subscribe to receive special discounts, early access deals, and new arrivals."
      />

      <form
        onSubmit={handleSubscribe}
        className="mt-16 flex items-center justify-center gap-2 max-w-md mx-auto"
      >
        <motion.input
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 bg-black/3 border border-black/10 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black/10"
        />

        <motion.button
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
          type="submit"
          className="bg-black uppercase text-white px-6 py-3.5 rounded-lg hover:bg-black/90 transition-colors"
        >
          Subscribe
        </motion.button>
      </form>
    </section>
  );
};

export default Newsletter;
