// ─── Register View ────────────────────────────────────────────────────────────
import { authController } from './auth.controller.js';
import { showToast }      from '../../utils/toast.js';
import { setLoading }     from '../../utils/ui.helpers.js';

export function renderRegisterView(container) {
  container.innerHTML = `
    <div class="page">
      <div style="width:100%;max-width:440px;">

        <!-- Header -->
        <div class="card__header">
          <div class="card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
            </svg>
          </div>
          <h1 class="card__title">Create Account</h1>
          <p class="card__subtitle">Join FreeAPI today</p>
        </div>

        <!-- Card -->
        <div class="card">
          <form id="register-form" class="form" novalidate>

            <!-- Username -->
            <div class="form-group">
              <label class="form-label" for="reg-username">Username</label>
              <input class="form-input" id="reg-username" type="text"
                placeholder="doejohn" autocomplete="username" required />
              <span class="field-error" id="err-reg-username"></span>
            </div>

            <!-- Email -->
            <div class="form-group">
              <label class="form-label" for="reg-email">Email</label>
              <input class="form-input" id="reg-email" type="email"
                placeholder="user@example.com" autocomplete="email" required />
              <span class="field-error" id="err-reg-email"></span>
            </div>

            <!-- Password -->
            <div class="form-group">
              <label class="form-label" for="reg-password">Password</label>
              <div class="input-wrap">
                <input class="form-input" id="reg-password" type="password"
                  placeholder="Min. 6 characters" autocomplete="new-password" required minlength="6" />
                <button type="button" class="eye-btn" data-target="reg-password" aria-label="Toggle password visibility">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7
                         -1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                </button>
              </div>
              <span class="field-error" id="err-reg-password"></span>
            </div>

            <!-- Role -->
            <div class="form-group">
              <label class="form-label" for="reg-role">Role</label>
              <select class="form-input form-select" id="reg-role">
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            <!-- Submit -->
            <button type="submit" class="btn btn-primary" id="reg-submit-btn">
              Create Account
            </button>

          </form>
        </div>

        <!-- Footer -->
        <p class="card__footer">
          Already have an account?
          <a href="#" class="link" id="go-to-login">Sign in</a>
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

  // Go to login
  container.querySelector('#go-to-login').addEventListener('click', e => {
    e.preventDefault();
    import('../../router/router.js').then(({ router }) => router.navigate('login'));
  });

  // Submit
  container.querySelector('#register-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!_validate()) return;

    const btn = document.getElementById('reg-submit-btn');
    setLoading(btn, true, 'Create Account');

    try {
      await authController.register({
        username: document.getElementById('reg-username').value.trim(),
        email:    document.getElementById('reg-email').value.trim(),
        password: document.getElementById('reg-password').value,
        role:     document.getElementById('reg-role').value,
      });

      showToast('Account created! Please sign in.', 'success');
      setTimeout(() => {
        import('../../router/router.js').then(({ router }) => router.navigate('login'));
      }, 1200);
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'error');
    } finally {
      setLoading(btn, false, 'Create Account');
    }
  });
}

function _validate() {
  let valid = true;

  const rules = [
    { id: 'reg-username', errId: 'err-reg-username', msg: 'Username is required.' },
    { id: 'reg-email',    errId: 'err-reg-email',    msg: 'Valid email is required.' },
    { id: 'reg-password', errId: 'err-reg-password', msg: 'Password must be at least 6 characters.', min: 6 },
  ];

  rules.forEach(({ id, errId, msg, min }) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(errId);
    const val   = input.value.trim();
    const fail  = !val || (min && val.length < min);

    err.textContent = fail ? msg : '';
    input.classList.toggle('is-error', fail);
    if (fail) valid = false;
  });

  return valid;
}
