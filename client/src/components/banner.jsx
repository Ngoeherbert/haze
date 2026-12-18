import { promoBanner } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";
import Icon from "./Icon";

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
          <Icon name="close" size={20} />
        </button>
      </div>
    </div>
  );
};

export default Banner;
