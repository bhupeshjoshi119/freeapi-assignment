// ─── Router ───────────────────────────────────────────────────────────────────
// Hash-based SPA router. Maps route names to view render functions.
// Lazy-loads each view module so only the needed code is fetched.

const ROUTES = {
  login:     () => import('../modules/auth/login.view.js').then(m => m.renderLoginView),
  register:  () => import('../modules/auth/register.view.js').then(m => m.renderRegisterView),
  dashboard: () => import('../modules/dashboard/dashboard.view.js').then(m => m.renderDashboardView),
};

const DEFAULT_ROUTE = 'login';

export const router = {
  _container: null,

  /** Call once on app boot with the root DOM element */
  init(container) {
    this._container = container;

    window.addEventListener('hashchange', () => this._handleRoute());
    this._handleRoute();
  },

  /** Programmatically navigate to a named route */
  navigate(routeName) {
    window.location.hash = routeName;
  },

  async _handleRoute() {
    const hash      = window.location.hash.replace('#', '') || DEFAULT_ROUTE;
    const routeFn   = ROUTES[hash];

    if (!routeFn) {
      this.navigate(DEFAULT_ROUTE);
      return;
    }

    try {
      const renderFn = await routeFn();
      this._container.innerHTML = '';
      renderFn(this._container);
    } catch (err) {
      console.error('[Router] Failed to load route:', hash, err);
    }
  },
};
