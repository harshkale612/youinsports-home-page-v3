import { createJSONStorage, type StateStorage } from "zustand/middleware";

/**
 * localStorage that never throws. Private browsing, a full quota or storage
 * switched off all leave the bag working for this visit instead of crashing it.
 */
const safeLocalStorage: StateStorage = {
  getItem(name) {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem(name, value) {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      // Not persisted this time; the in-memory store still holds it.
    }
  },
  removeItem(name) {
    try {
      window.localStorage.removeItem(name);
    } catch {
      // Nothing to remove.
    }
  },
};

export function shopStorage<S>() {
  return createJSONStorage<S>(() => safeLocalStorage);
}

/** Storage keys, prefixed like the theme's `youinsports-theme`. */
export const CART_STORAGE_KEY = "youinsports-cart";
export const WISHLIST_STORAGE_KEY = "youinsports-wishlist";
