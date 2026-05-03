// ─── Dashboard View ───────────────────────────────────────────────────────────
import { authController } from '../auth/auth.controller.js';
import { userStore }      from '../../store/user.store.js';
import { showToast }      from '../../utils/toast.js';
import { setLoading }     from '../../utils/ui.helpers.js';

const LOGOUT_ICON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
  </svg>`;

export function renderDashboardView(container) {
  container.innerHTML = `
    <div class="dashboard">

      <!-- Navbar -->
      <nav class="navbar">
        <div class="navbar__brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
          <span>FreeAPI Auth</span>
        </div>
        <button class="btn btn-danger" id="logout-btn" style="font-size:0.82rem;padding:0.45rem 0.9rem;">
          ${LOGOUT_ICON} Logout
        </button>
      </nav>

      <!-- Main -->
      <main class="dashboard__main">
        <div class="profile-card">

          <!-- Skeleton -->
          <div id="profile-skeleton" class="skeleton-wrap">
            <div class="skeleton skeleton--circle"></div>
            <div class="skeleton-lines">
              <div class="skeleton skeleton--line skeleton--lg"></div>
              <div class="skeleton skeleton--line skeleton--sm"></div>
            </div>
          </div>

          <!-- Content -->
          <div id="profile-content" class="hidden">
            <div class="profile-header">
              <div class="profile-avatar" id="profile-avatar">?</div>
              <div>
                <p class="profile-name" id="profile-name">—</p>
                <span class="profile-badge" id="profile-role">—</span>
              </div>
            </div>

            <div class="profile-grid">
              <div class="profile-field">
                <span class="profile-field__label">Username</span>
                <span class="profile-field__value" id="p-username">—</span>
              </div>
              <div class="profile-field">
                <span class="profile-field__label">Email</span>
                <span class="profile-field__value" id="p-email">—</span>
              </div>
              <div class="profile-field">
                <span class="profile-field__label">Role</span>
                <span class="profile-field__value" id="p-role">—</span>
              </div>
              <div class="profile-field">
                <span class="profile-field__label">Account ID</span>
                <span class="profile-field__value profile-field__value--mono" id="p-id">—</span>
              </div>
              <div class="profile-field profile-field--full">
                <span class="profile-field__label">Member Since</span>
                <span class="profile-field__value" id="p-created">—</span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  `;

  _loadProfile();
  _bindEvents(container);
}

function _loadProfile() {
  const user = userStore.get();
  if (user) {
    _populate(user);
  } else {
    const unsub = userStore.subscribe(u => {
      if (u) { _populate(u); unsub(); }
    });
  }
}

function _populate(user) {
  const skeleton = document.getElementById('profile-skeleton');
  const content  = document.getElementById('profile-content');
  if (!skeleton || !content) return;

  const initials = (user.username || user.name || '?').slice(0, 2).toUpperCase();
  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('profile-name').textContent   = user.username || user.name || '—';
  document.getElementById('profile-role').textContent   = user.role     || '—';
  document.getElementById('p-username').textContent     = user.username || '—';
  document.getElementById('p-email').textContent        = user.email    || '—';
  document.getElementById('p-role').textContent         = user.role     || '—';
  document.getElementById('p-id').textContent           = user._id || user.id || '—';
  document.getElementById('p-created').textContent      = user.createdAt
    ? new Date(user.createdAt).toLocaleString()
    : '—';

  skeleton.classList.add('hidden');
  content.classList.remove('hidden');
}

function _bindEvents(container) {
  container.querySelector('#logout-btn').addEventListener('click', async e => {
    const btn = e.currentTarget;
    setLoading(btn, true, 'Logout');

    try {
      await authController.logout();
    } catch (err) {
      showToast(err.message || 'Logout failed.', 'error');
      setLoading(btn, false, `${LOGOUT_ICON} Logout`);
    }
  });
}
