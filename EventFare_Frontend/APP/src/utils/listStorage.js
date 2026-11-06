const KEYS = { favourites: "ef_favourites", wishlist: "ef_wishlist" };
const EVENT = "ef-lists-changed";

export const getList = (type) => {
  try {
    return JSON.parse(window.localStorage.getItem(KEYS[type]) || "[]");
  } catch {
    return [];
  }
};

const save = (type, list) => {
  window.localStorage.setItem(KEYS[type], JSON.stringify(list));
  window.dispatchEvent(new Event(EVENT));
};

export const isSaved = (type, id) => getList(type).some((m) => m.id === id);

export const toggleSaved = (type, movie) => {
  const list = getList(type);
  const exists = list.some((m) => m.id === movie.id);
  save(type, exists ? list.filter((m) => m.id !== movie.id) : [...list, movie]);
  return !exists;
};

export const removeSaved = (type, id) => save(type, getList(type).filter((m) => m.id !== id));

export const subscribeLists = (callback) => {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};