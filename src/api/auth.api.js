// ─── Auth API Module ──────────────────────────────────────────────────────────
// Pure API calls — no DOM, no UI logic.
// Think of this as your "controller/service" layer on the frontend.

import { http }       from '../services/http.service.js';
import { API_CONFIG } from '../config/api.config.js';

const { ENDPOINTS } = API_CONFIG;

/**
 * Register a new user.
 * @param {{ username, email, password, role }} payload
 */
export async function registerUser(payload) {
  return http.post(ENDPOINTS.REGISTER, payload);
}

/**
 * Login with username + password.
 * @param {{ username, password }} payload
 */
export async function loginUser(payload) {
  return http.post(ENDPOINTS.LOGIN, payload);
}

/**
 * Logout the current user.
 */
export async function logoutUser() {
  return http.post(ENDPOINTS.LOGOUT, {});
}

/**
 * Fetch the currently authenticated user's profile.
 */
export async function getCurrentUser() {
  return http.get(ENDPOINTS.CURRENT_USER);
}
