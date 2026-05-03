#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# FreeAPI – Logout User
# POST https://api.freeapi.app/api/v1/users/logout
#
# Logs out the currently authenticated user and clears the session.
# Requires a valid access token (Bearer) or session cookie.
# ─────────────────────────────────────────────────────────────────────────────

# Option 1 – using Bearer token (replace <ACCESS_TOKEN> with the token from login)
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -H "Authorization: Bearer <ACCESS_TOKEN>"

# Option 2 – using session cookie saved during login
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -b cookies.txt

# ─────────────────────────────────────────────────────────────────────────────
# Expected success response (200 OK):
# {
#   "statusCode": 200,
#   "data": {},
#   "message": "User logged out",
#   "success": true
# }
#
# Common error responses:
#   401 – Unauthorized (missing or expired token/cookie)
# ─────────────────────────────────────────────────────────────────────────────
