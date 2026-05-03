// ─── UI Helpers ───────────────────────────────────────────────────────────────
// Reusable DOM utility functions shared across all modules.

/**
 * Toggle a button's loading state.
 * @param {HTMLButtonElement} btn
 * @param {boolean} loading
 * @param {string} defaultLabel  - HTML string for the default label
 */
export function setLoading(btn, loading, defaultLabel) {
  if (loading) {
    btn.disabled = true;
    btn.dataset.originalLabel = btn.innerHTML;
    btn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Please wait…</span>`;
  } else {
    btn.disabled = false;
    btn.innerHTML = defaultLabel || btn.dataset.originalLabel || 'Submit';
  }
}

/**
 * Add/remove a CSS class based on a condition.
 */
export function toggleClass(el, className, condition) {
  el.classList.toggle(className, condition);
}

/**
 * Show an element (removes 'hidden' class).
 */
export function show(el) { el.classList.remove('hidden'); }

/**
 * Hide an element (adds 'hidden' class).
 */
export function hide(el) { el.classList.add('hidden'); }
