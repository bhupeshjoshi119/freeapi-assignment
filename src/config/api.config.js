// ─── API Configuration ────────────────────────────────────────────────────────
// Single source of truth for all API settings.
// Change BASE_URL here to point to a different environment.

export const API_CONFIG = {
  BASE_URL: 'https://api.freeapi.app/api/v1',
  ENDPOINTS: {
    REGISTER:     '/users/register',
    LOGIN:        '/users/login',
    LOGOUT:       '/users/logout',
    CURRENT_USER: '/users/current-user',
  },
};
