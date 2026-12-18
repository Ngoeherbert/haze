import { promoBanner } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";

const Banner = () => {
  const { showBanner, dismissBanner, claimDeal } = useShopStore();

  if (!showBanner || !promoBanner.isActive) return null;

  return (
    <div className="flex flex-wrap max-md:hidden items-center justify-center md:justify-between gap-4 bg-red-500 py-2 px-auto">
      <p
        onClick={() => claimDeal(promoBanner.promoCode)}
        className="text-white font-medium cursor-pointer"
      >
        Claim <span className="font-bold">10% off</span> on orders with code{" "}
        <span className="font-bold">{promoBanner.promoCode}</span> - Limited
        time only!
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => claimDeal(promoBanner.promoCode)}
          className="px-4 py-1 rounded-full bg-white text-black hover:bg-gray-100 transition"
        >
          {promoBanner.buttonText}
        </button>

        <button
          type="button"
          onClick={dismissBanner}
          aria-label="Close banner"
          className="text-white hover:text-white/80 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Banner;
