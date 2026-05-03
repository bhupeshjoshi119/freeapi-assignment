// ─── App Entry Point ──────────────────────────────────────────────────────────
// Boots the application: initialises the router, then checks for an
// existing session so returning users land directly on the dashboard.

import { router }         from './router/router.js';
import { authController } from './modules/auth/auth.controller.js';

const appRoot = document.getElementById('app');

// Boot router
router.init(appRoot);

// Check if user already has a valid session
authController.checkSession();
