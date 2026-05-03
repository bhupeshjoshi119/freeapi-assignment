#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# FreeAPI – Login User
# POST https://api.freeapi.app/api/v1/users/login
#
# Authenticates a registered user and returns an access token + sets cookies.
# Required fields: username, password
# ─────────────────────────────────────────────────────────────────────────────

curl -X POST https://api.freeapi.app/api/v1/users/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "doejohn",
    "password": "test@123"
  }'

# -c cookies.txt  →  saves the session cookie for use in subsequent requests
#
# ─────────────────────────────────────────────────────────────────────────────
# Expected success response (200 OK):
# {
#   "statusCode": 200,
#   "data": {
#     "user": { "_id": "...", "username": "doejohn", "email": "...", "role": "ADMIN" },
#     "accessToken": "<jwt_token>",
#     "refreshToken": "<refresh_token>"
#   },
#   "message": "User logged in successfully",
#   "success": true
# }
#
# Common error responses:
#   400 – Missing username or password
#   404 – User does not exist
#   401 – Invalid credentials
# ─────────────────────────────────────────────────────────────────────────────
