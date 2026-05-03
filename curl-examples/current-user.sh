#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# FreeAPI – Get Current User
# GET https://api.freeapi.app/api/v1/users/current-user
#
# Returns the profile details of the currently authenticated user.
# Requires a valid access token (Bearer) or session cookie.
# ─────────────────────────────────────────────────────────────────────────────

# Option 1 – using Bearer token (replace <ACCESS_TOKEN> with the token from login)
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -H "Authorization: Bearer <ACCESS_TOKEN>"

# Option 2 – using session cookie saved during login
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -b cookies.txt

# ─────────────────────────────────────────────────────────────────────────────
# Expected success response (200 OK):
# {
#   "statusCode": 200,
#   "data": {
#     "_id": "<user_id>",
#     "username": "doejohn",
#     "email": "user.email@domain.com",
#     "role": "ADMIN",
#     "createdAt": "...",
#     "updatedAt": "..."
#   },
#   "message": "Current user fetched successfully",
#   "success": true
# }
#
# Common error responses:
#   401 – Unauthorized (missing or expired token/cookie)
# ─────────────────────────────────────────────────────────────────────────────
