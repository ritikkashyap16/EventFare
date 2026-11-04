const SESSION_KEY = "eventfare.auth.session";
const USERS_KEY = "eventfare.auth.users";

function readUsers() {
  try {
    return JSON.parse(window.localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

export function getAuthSession() {
  try {
    const session = JSON.parse(window.localStorage.getItem(SESSION_KEY) || "null");
    return session?.phone ? session : null;
  } catch {
    return null;
  }
}

export function getAuthUser(phone) {
  return readUsers()[phone] || null;
}

export function saveAuthSession(user) {
  const users = readUsers();
  const savedUser = { ...users[user.phone], ...user };
  users[user.phone] = savedUser;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(savedUser));
  return savedUser;
}

export function clearAuthSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function isWalletActivated(userOrPhone) {
  try {
    const session = getAuthSession();
    const phone = typeof userOrPhone === "string" ? userOrPhone : userOrPhone?.phone || session?.phone;
    if (!phone) return false;

    // Check localStorage direct flag
    const directFlag = window.localStorage.getItem(`eventfare.wallet.activated.${phone}`);
    if (directFlag === "true") return true;

    // Check user record
    const user = getAuthUser(phone);
    if (user?.walletActivated) return true;
    if (session?.phone === phone && session?.walletActivated) return true;

    return false;
  } catch {
    return false;
  }
}

export function setWalletActivated(userOrPhone, status = true) {
  try {
    const session = getAuthSession();
    const phone = typeof userOrPhone === "string" ? userOrPhone : userOrPhone?.phone || session?.phone;
    if (!phone) return;

    window.localStorage.setItem(`eventfare.wallet.activated.${phone}`, String(status));

    const users = readUsers();
    if (users[phone]) {
      users[phone].walletActivated = status;
      window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    if (session && session.phone === phone) {
      session.walletActivated = status;
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch (err) {
    console.error("Failed to set wallet activation:", err);
  }
}
