import { promoBanner } from "../assets/assets";


const Banner = () => {
  

  return (
    <div className="w-full flex items-center justify-between px-4 md:px-14 py-2 font-medium text-xs sm:text-sm text-white bg-brand">
      <p className="truncate">
        Claim <span className="font-bold">10% off</span> on orders with code{" "}
        <span className="font-bold">{promoBanner.promoCode}</span> - Limited
        time only!
      </p>

      <div className="flex items-center space-x-4 sm:space-x-6 shrink-0">
        <button
          type="button"
          
          className="font-medium text-xs text-neutral-900 bg-white px-4 py-1.5 rounded-full hover:bg-neutral-100 transition"
        >
          {promoBanner.buttonText}
        </button>

        <button
          type="button"
        //   onClick={dismissBanner}
          aria-label="Close banner"
          className="text-white/80 hover:text-white transition p-1"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              y="12.532"
              width="17.498"
              height="2.1"
              rx="1.05"
              transform="rotate(-45.74 0 12.532)"
              fill="currentColor"
            />
            <rect
              x="12.533"
              y="13.915"
              width="17.498"
              height="2.1"
              rx="1.05"
              transform="rotate(-135.74 12.533 13.915)"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Banner;
