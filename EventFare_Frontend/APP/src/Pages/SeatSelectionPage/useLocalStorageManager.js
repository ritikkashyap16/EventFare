const STORAGE_KEY = "seatSelectionCart";

export function loadSeatSelectionCart() {
  if (typeof window === "undefined") return [];

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error("Failed to load seat selection cart from localStorage:", error);
    return [];
  }
}

export function saveSeatSelectionCart(items) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Failed to save seat selection cart to localStorage:", error);
  }
}

export function addSeatSelectionCartItem(item) {
  const cart = loadSeatSelectionCart();
  const nextCart = [...cart, item];
  saveSeatSelectionCart(nextCart);
  return nextCart;
}

export function clearSeatSelectionCart() {
  saveSeatSelectionCart([]);
}

export default function useLocalStorageManager() {
  const addToCart = (item) => addSeatSelectionCartItem(item);
  const loadCart = () => loadSeatSelectionCart();
  const clearCart = () => clearSeatSelectionCart();

  return {
    addToCart,
    loadCart,
    clearCart,
  };
}
