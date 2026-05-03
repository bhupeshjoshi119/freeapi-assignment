// ─── User Store ───────────────────────────────────────────────────────────────
// In-memory store for the currently authenticated user.
// Acts like a lightweight state manager — no framework needed.

let _currentUser = null;
const _listeners = new Set();

export const userStore = {
  /** Return the current user object or null */
  get() {
    return _currentUser;
  },

  /** Set user and notify all subscribers */
  set(user) {
    _currentUser = user;
    _listeners.forEach(fn => fn(user));
  },

  /** Clear user (on logout) */
  clear() {
    _currentUser = null;
    _listeners.forEach(fn => fn(null));
  },

  /** Subscribe to user changes. Returns unsubscribe function. */
  subscribe(fn) {
    _listeners.add(fn);
    return () => _listeners.delete(fn);
  },
};
