# FreeAPI Auth — Frontend Authentication App

A modular, vanilla JavaScript authentication application built on top of the [FreeAPI](https://freeapi.app) authentication module. No frameworks, no build tools — just HTML, CSS, and ES Modules.

---

## Live Demo

> Deploy to [Netlify](https://netlify.com), [Vercel](https://vercel.com), or [GitHub Pages](https://pages.github.com) and paste your link here.

---

## Features

- **Register** — create a new account with username, email, password, and role
- **Login** — authenticate and receive a session (cookie + Bearer token fallback)
- **Dashboard** — view your full profile fetched from the API
- **Logout** — clear session and return to login
- **Session persistence** — returning users skip login if their session is still valid
- **Toast notifications** — success and error feedback on every action
- **Loading states** — spinners on all async buttons
- **Client-side validation** — inline field errors before hitting the API
- **Responsive UI** — works on mobile and desktop
- **Modular architecture** — every concern lives in its own file

---

## Project Structure

```
freeapi-auth/
├── index.html                        # Single HTML shell — just <div id="app">
├── API-COMMANDS.md                   # cURL reference for all 4 auth endpoints
│
├── curl-examples/                    # Standalone shell scripts for API testing
│   ├── register-user.sh
│   ├── login-user.sh
│   ├── logout-user.sh
│   └── current-user.sh
│
└── src/
    ├── main.js                       # App entry point — boots router + checks session
    │
    ├── config/
    │   └── api.config.js             # Base URL and all endpoint paths
    │
    ├── services/
    │   └── http.service.js           # Fetch wrapper — headers, token injection, error normalisation
    │
    ├── store/
    │   ├── token.store.js            # localStorage access token management
    │   └── user.store.js             # In-memory user state with pub/sub
    │
    ├── api/
    │   └── auth.api.js               # Pure API call functions (register, login, logout, currentUser)
    │
    ├── modules/
    │   ├── auth/
    │   │   ├── auth.controller.js    # Business logic — token save, user load, navigation
    │   │   ├── login.view.js         # Login form template + event handlers
    │   │   └── register.view.js      # Register form template + event handlers
    │   └── dashboard/
    │       └── dashboard.view.js     # Profile card + logout button
    │
    ├── router/
    │   └── router.js                 # Hash-based SPA router with lazy-loaded views
    │
    ├── utils/
    │   ├── toast.js                  # Toast notification system
    │   └── ui.helpers.js             # setLoading, show, hide DOM helpers
    │
    └── styles/
        └── main.css                  # All styles — dark theme, responsive
```

---

## Architecture Overview

The project mirrors a backend/frontend separation pattern:

| Frontend Layer | Backend Equivalent |
|---|---|
| `api.config.js` | Environment / config file |
| `http.service.js` | Axios instance / HTTP client |
| `auth.api.js` | API route definitions |
| `auth.controller.js` | Controller / service layer |
| `token.store.js` | Session management |
| `user.store.js` | Application state |
| `router.js` | Express router |
| `*.view.js` | View / template layer |

---

## API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/users/register` | Create a new account |
| `POST` | `/api/v1/users/login` | Authenticate and get token |
| `POST` | `/api/v1/users/logout` | Clear session |
| `GET`  | `/api/v1/users/current-user` | Fetch logged-in user profile |

Full cURL examples → [`API-COMMANDS.md`](./API-COMMANDS.md)

---

## Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- A static file server — **required** because ES Modules do not work over `file://`

### Option 1 — VS Code Live Server (recommended for development)

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code
2. Open the project folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Browser opens at `http://127.0.0.1:5500`

### Option 2 — Node.js `serve`

```bash
# Install once globally
npm install -g serve

# Run from the project root
serve .
```

Open `http://localhost:3000` in your browser.

### Option 3 — Python HTTP server

```bash
# Python 3
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

### Option 4 — npx (no install needed)

```bash
npx serve .
```

---

## Configuration

All API settings live in one file — **`src/config/api.config.js`**:

```js
export const API_CONFIG = {
  BASE_URL: 'https://api.freeapi.app/api/v1',
  ENDPOINTS: {
    REGISTER:     '/users/register',
    LOGIN:        '/users/login',
    LOGOUT:       '/users/logout',
    CURRENT_USER: '/users/current-user',
  },
};
```

To point the app at a different environment (e.g. your own self-hosted FreeAPI instance):

1. Open `src/config/api.config.js`
2. Change `BASE_URL` to your server URL:

```js
BASE_URL: 'http://localhost:8080/api/v1',   // local FreeAPI instance
// or
BASE_URL: 'https://your-railway-app.up.railway.app/api/v1',
```

No other files need to change.

---

## Self-Hosting FreeAPI (optional)

If you want to run the backend locally instead of using the public server:

```bash
# Clone the FreeAPI backend
git clone https://github.com/hiteshchoudhary/apihub.git
cd apihub

# Copy environment file and fill in your values
cp .env.sample .env

# Run with Docker (recommended)
docker-compose up --build --attach backend
```

Then update `BASE_URL` in `src/config/api.config.js` to `http://localhost:8080/api/v1`.

> See the [FreeAPI docs](https://github.com/hiteshchoudhary/apihub#installation) for full setup instructions.

---

## Testing the API with cURL

Quick copy-paste flow to test all four endpoints from your terminal:

```bash
# 1. Register
curl -X POST https://api.freeapi.app/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"test@123","role":"ADMIN","username":"doejohn"}'

# 2. Login (saves session cookie)
curl -X POST https://api.freeapi.app/api/v1/users/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"username":"doejohn","password":"test@123"}'

# 3. Get current user
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -b cookies.txt

# 4. Logout
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -b cookies.txt
```

Individual scripts are in the [`curl-examples/`](./curl-examples/) folder.

---

## Deployment

### Netlify (drag and drop)

1. Go to [netlify.com](https://netlify.com) → **Add new site** → **Deploy manually**
2. Drag the project folder into the upload area
3. Done — your site is live

### Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy --dir . --prod
```

### Vercel

```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages

1. Push the project to a GitHub repository
2. Go to **Settings** → **Pages**
3. Set source to **Deploy from a branch** → `main` → `/ (root)`
4. Your site will be live at `https://<username>.github.io/<repo-name>`

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to your fork: `git push origin feat/your-feature`
5. Open a Pull Request

---

## License

MIT — free to use, modify, and distribute.
