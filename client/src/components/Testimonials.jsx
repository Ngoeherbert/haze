import { motion } from "motion/react";
import { brandInfo, testimonials } from "../assets/assets";
import SectionHeader from "./SectionHeader";
import Icon from "./Icon";

const Testimonials = () => {
  return (
    <section className="pt-42 px-auto">
      <SectionHeader
        title="What our customers say"
        subtitle={brandInfo.tagline}
      />

      <div className="mt-16 flex flex-wrap items-center justify-center gap-6 max-w-6xl mx-auto">
        {testimonials.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: (index % 2) * 0.1,
              ease: "easeOut",
            }}
            className="p-4 border border-black/10 rounded-xl max-w-87"
          >
            <div className="flex items-center gap-3">
              <img
                src={review.avatar}
                alt={review.name}
                width={44}
                height={44}
                loading="lazy"
                className="rounded-full size-11 aspect-square object-cover"
              />

              <div>
                <h3 className="flex items-center gap-2 text-base font-medium">
                  {review.name}
                  {review.verified && (
                      <Icon name="check" size={12} className="text-zinc-600 shrink-0" />
                    )}
                  </h3>
                <p className="text-black/50">{review.handle}</p>
              </div>
            </div>

            <p className="text-black/60 mt-3">{review.comment}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
