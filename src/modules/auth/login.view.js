// ─── Login View ───────────────────────────────────────────────────────────────
import { authController } from './auth.controller.js';
import { showToast }      from '../../utils/toast.js';
import { setLoading }     from '../../utils/ui.helpers.js';

export function renderLoginView(container) {
  container.innerHTML = `
    <div class="page">
      <div style="width:100%;max-width:440px;">

        <!-- Header -->
        <div class="card__header">
          <div class="card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </div>
          <h1 class="card__title">Welcome Back</h1>
          <p class="card__subtitle">Sign in to your account</p>
        </div>

        <!-- Card -->
        <div class="card">
          <form id="login-form" class="form" novalidate>

            <!-- Username -->
            <div class="form-group">
              <label class="form-label" for="login-username">Username</label>
              <input class="form-input" id="login-username" type="text"
                placeholder="doejohn" autocomplete="username" required />
              <span class="field-error" id="err-login-username"></span>
            </div>

            <!-- Password -->
            <div class="form-group">
              <label class="form-label" for="login-password">Password</label>
              <div class="input-wrap">
                <input class="form-input" id="login-password" type="password"
                  placeholder="••••••••" autocomplete="current-password" required />
                <button type="button" class="eye-btn" data-target="login-password" aria-label="Toggle password visibility">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7
                         -1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                </button>
              </div>
              <span class="field-error" id="err-login-password"></span>
            </div>

            <!-- Submit -->
            <button type="submit" class="btn btn-primary" id="login-submit-btn">
              Sign In
            </button>

          </form>
        </div>

        <!-- Footer -->
        <p class="card__footer">
          Don't have an account?
          <a href="#" class="link" id="go-to-register">Register</a>
        </p>

      </div>
    </div>
  `;

  _bindEvents(container);
}

function _bindEvents(container) {
  // Eye toggle
  container.querySelectorAll('.eye-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // Go to register
  container.querySelector('#go-to-register').addEventListener('click', e => {
    e.preventDefault();
    import('../../router/router.js').then(({ router }) => router.navigate('register'));
  });

  // Submit
  container.querySelector('#login-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!_validate()) return;

    const btn = document.getElementById('login-submit-btn');
    setLoading(btn, true, 'Sign In');

    try {
      await authController.login({
        username: document.getElementById('login-username').value.trim(),
        password: document.getElementById('login-password').value,
      });
    } catch (err) {
      showToast(err.message || 'Login failed.', 'error');
    } finally {
      setLoading(btn, false, 'Sign In');
    }
  });
}

function _validate() {
  let valid = true;

  const rules = [
    { id: 'login-username', errId: 'err-login-username', msg: 'Username is required.' },
    { id: 'login-password', errId: 'err-login-password', msg: 'Password is required.' },
  ];

  rules.forEach(({ id, errId, msg }) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(errId);
    const fail  = !input.value.trim();

    err.textContent = fail ? msg : '';
    input.classList.toggle('is-error', fail);
    if (fail) valid = false;
  });

  return valid;
}
