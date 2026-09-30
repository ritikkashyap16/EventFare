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