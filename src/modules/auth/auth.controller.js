// ─── Auth Controller ──────────────────────────────────────────────────────────
// Bridges the API layer and the UI layer.
// Handles business logic: token storage, user state, redirects.

import { registerUser, loginUser, logoutUser, getCurrentUser } from '../../api/auth.api.js';
import { tokenStore } from '../../store/token.store.js';
import { userStore }  from '../../store/user.store.js';
import { router }     from '../../router/router.js';

export const authController = {

  async register({ username, email, password, role }) {
    const data = await registerUser({ username, email, password, role });
    return data;
  },

  async login({ username, password }) {
    const data = await loginUser({ username, password });

    // Store token if API returns one in body (fallback for non-cookie envs)
    const token = data?.data?.accessToken || data?.data?.token;
    if (token) tokenStore.set(token);

    // Fetch and cache the user profile
    await authController.loadCurrentUser();

    router.navigate('dashboard');
    return data;
  },

  async logout() {
    await logoutUser();
    tokenStore.clear();
    userStore.clear();
    router.navigate('login');
  },

  async loadCurrentUser() {
    const data = await getCurrentUser();
    const user = data?.data;
    if (user) userStore.set(user);
    return user;
  },

  /** Called on app boot — silently checks if user is already logged in */
  async checkSession() {
    try {
      await authController.loadCurrentUser();
      router.navigate('dashboard');
    } catch {
      router.navigate('login');
    }
  },
};
