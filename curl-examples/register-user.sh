#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# FreeAPI – Register User
# POST https://api.freeapi.app/api/v1/users/register
#
# Creates a new user account.
# Required fields: email, password, role, username
# ─────────────────────────────────────────────────────────────────────────────

curl -X POST https://api.freeapi.app/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user.email@domain.com",
    "password": "test@123",
    "role": "ADMIN",
    "username": "doejohn"
  }'

# ─────────────────────────────────────────────────────────────────────────────
# Expected success response (201 Created):
# {
#   "statusCode": 201,
#   "data": {
#     "_id": "<user_id>",
#     "username": "doejohn",
#     "email": "user.email@domain.com",
#     "role": "ADMIN",
#     "createdAt": "...",
#     "updatedAt": "..."
#   },
#   "message": "Users registered successfully",
#   "success": true
# }
#
# Common error responses:
#   400 – Validation error (missing/invalid fields)
#   409 – User with this username or email already exists
# ─────────────────────────────────────────────────────────────────────────────
