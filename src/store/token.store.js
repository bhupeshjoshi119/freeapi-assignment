// ─── Token Store ──────────────────────────────────────────────────────────────
// Manages access token persistence in localStorage.
// Keeps token logic in one place — swap to sessionStorage or memory easily.

const KEY = 'freeapi_access_token';

export const tokenStore = {
  get()        { return localStorage.getItem(KEY); },
  set(token)   { localStorage.setItem(KEY, token); },
  clear()      { localStorage.removeItem(KEY); },
  exists()     { return !!localStorage.getItem(KEY); },
};
