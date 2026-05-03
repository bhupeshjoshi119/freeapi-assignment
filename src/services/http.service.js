// ─── HTTP Service ─────────────────────────────────────────────────────────────
// Low-level fetch wrapper. Handles headers, credentials, token injection,
// and normalises error responses — similar to an axios instance in a backend.

import { API_CONFIG } from '../config/api.config.js';
import { tokenStore } from '../store/token.store.js';

/**
 * Core request method.
 * @param {string} endpoint  - relative path e.g. '/users/login'
 * @param {object} options   - fetch options override
 * @returns {Promise<object>} parsed JSON response
 */
async function request(endpoint, options = {}) {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;

  const token = tokenStore.get();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const config = {
    credentials: 'include',   // send/receive cookies for session-based auth
    ...options,
    headers,
  };

  const response = await fetch(url, config);
  const data = await response.json();

  if (!response.ok) {
    // Normalise error so callers always get { message, statusCode }
    const err = new Error(data.message || 'Something went wrong');
    err.statusCode = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

// ─── Convenience methods ──────────────────────────────────────────────────────

export const http = {
  get:  (endpoint, options = {}) =>
    request(endpoint, { method: 'GET', ...options }),

  post: (endpoint, body, options = {}) =>
    request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      ...options,
    }),
};
