import { create } from "zustand";
import { toast } from "sonner";

export const useShopStore = create((set, get) => ({
  cart: [],
  wishlist: [],
  showBanner: true,

  dismissBanner: () => set({ showBanner: false }),

  claimDeal: (code) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Promo code ${code} copied to clipboard!`);
  },

  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      });
    } else {
      set({ cart: [...cart, { ...product, qty: 1 }] });
    }

    toast.success(`Added ${product.name} to cart`);
  },

  removeFromCart: (productId) => {
    set({
      cart: get().cart.filter((item) => item.id !== productId),
    });
    toast.info("Item removed from cart");
  },

  toggleWishlist: (product) => {
    const { wishlist } = get();
    const exists = wishlist.some((item) => item.id === product.id);

    if (exists) {
      set({ wishlist: wishlist.filter((item) => item.id !== product.id) });
      toast.info(`Removed ${product.name} from wishlist`);
    } else {
      set({ wishlist: [...wishlist, product] });
      toast.success(`Saved ${product.name} to wishlist`);
    }
  },
}));
