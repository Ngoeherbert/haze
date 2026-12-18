import { motion } from "motion/react";
import { brandInfo, testimonials } from "../assets/assets";
import SectionHeader from "./SectionHeader";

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
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z"
                        fill="#1e2939"
                      />
                    </svg>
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
