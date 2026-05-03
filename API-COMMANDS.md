# FreeAPI Auth — cURL Commands

Base URL: `https://api.freeapi.app/api/v1/users`

---

## 1. Register User

**POST** `/register`

```bash
curl -X POST https://api.freeapi.app/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demouser@domain.com",
    "password": "test@123",
    "role": "ADMIN",
    "username": "demouser"
  }'
```

**Success response `201`:**
```json
{
  "statusCode": 201,
  "data": {
    "_id": "<user_id>",
    "username": "demouser",
    "email": "demouser@domain.com",
    "role": "ADMIN",
    "createdAt": "2026-05-03T00:00:00.000Z"
  },
  "message": "Users registered successfully",
  "success": true
}
```

**Error codes:**
| Code | Reason |
|------|--------|
| 400  | Missing or invalid fields |
| 409  | Username or email already exists |

---

## 2. Login User

**POST** `/login`

```bash
curl -X POST https://api.freeapi.app/api/v1/users/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "demouser",
    "password": "test@123"
  }'
```

> `-c cookies.txt` saves the session cookie so you can use it in logout and current-user requests.

**Success response `200`:**
```json
{
  "statusCode": 200,
  "data": {
    "user": {
      "_id": "<user_id>",
      "username": "doejohn",
      "email": "user.email@domain.com",
      "role": "ADMIN"
    },
    "accessToken": "<jwt_access_token>",
    "refreshToken": "<jwt_refresh_token>"
  },
  "message": "User logged in successfully",
  "success": true
}
```

**Error codes:**
| Code | Reason |
|------|--------|
| 400  | Missing username or password |
| 401  | Invalid credentials |
| 404  | User does not exist |

---

## 3. Logout User

**POST** `/logout`

### Using Bearer token
```bash
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

### Using session cookie (from login)
```bash
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -b cookies.txt
```

> Replace `<ACCESS_TOKEN>` with the `accessToken` value returned from the login response.

**Success response `200`:**
```json
{
  "statusCode": 200,
  "data": {},
  "message": "User logged out",
  "success": true
}
```

**Error codes:**
| Code | Reason |
|------|--------|
| 401  | Unauthorized — missing or expired token/cookie |

---

## 4. Get Current User

**GET** `/current-user`

### Using Bearer token
```bash
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

### Using session cookie (from login)
```bash
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -b cookies.txt
```

**Success response `200`:**
```json
{
  "statusCode": 200,
  "data": {
    "_id": "<user_id>",
    "username": "doejohn",
    "email": "user.email@domain.com",
    "role": "ADMIN",
    "createdAt": "2026-05-03T00:00:00.000Z",
    "updatedAt": "2026-05-03T00:00:00.000Z"
  },
  "message": "Current user fetched successfully",
  "success": true
}
```

**Error codes:**
| Code | Reason |
|------|--------|
| 401  | Unauthorized — missing or expired token/cookie |

---

## Full Flow (copy-paste sequence)

```bash
# Step 1 — Register
curl -X POST https://api.freeapi.app/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user.email@domain.com","password":"test@123","role":"ADMIN","username":"doejohn"}'

# Step 2 — Login (saves cookie to cookies.txt)
curl -X POST https://api.freeapi.app/api/v1/users/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"username":"doejohn","password":"test@123"}'

# Step 3 — Get current user (uses saved cookie)
curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -b cookies.txt

# Step 4 — Logout (uses saved cookie)
curl -X POST https://api.freeapi.app/api/v1/users/logout \
  -b cookies.txt
```

examples % curl -X POST https://api.freeapi.app/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demouser@domain.com",
    "password": "test@123",
    "role": "ADMIN",
    "username": "demouser"
  }'
{"statusCode":200,"data":{"user":{"_id":"69f7562c15d4cbef4cd7d481","avatar":{"url":"https://via.placeholder.com/200x200.png","localPath":"","_id":"69f7562c15d4cbef4cd7d480"},"username":"demouser","email":"demouser@domain.com","role":"ADMIN","loginType":"EMAIL_PASSWORD","isEmailVerified":false,"createdAt":"2026-05-03T14:05:32.521Z","updatedAt":"2026-05-03T14:05:32.590Z","__v":0}},"message":"Users registered successfully and verification email has been sent on your email.","success":true}%     
examples % curl -X POST https://api.freeapi.app/api/v1/users/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "demouser",
    "password": "test@123"
  }'

{"statusCode":200,"data":{"user":{"_id":"69f7562c15d4cbef4cd7d481","avatar":{"url":"https://via.placeholder.com/200x200.png","localPath":"","_id":"69f7562c15d4cbef4cd7d480"},"username":"demouser","email":"demouser@domain.com","role":"ADMIN","loginType":"EMAIL_PASSWORD","isEmailVerified":false,"createdAt":"2026-05-03T14:05:32.521Z","updatedAt":"2026-05-03T14:06:17.522Z","__v":0},"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWY3NTYyYzE1ZDRjYmVmNGNkN2Q0ODEiLCJlbWFpbCI6ImRlbW91c2VyQGRvbWFpbi5jb20iLCJ1c2VybmFtZSI6ImRlbW91c2VyIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzc3ODE3MTc3LCJleHAiOjE3Nzc5MDM1Nzd9.fvxxKDF4WyzUowhnRG5_agDoZEUqUcIw8wbjXJKgbRw","refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWY3NTYyYzE1ZDRjYmVmNGNkN2Q0ODEiLCJpYXQiOjE3Nzc4MTcxNzcsImV4cCI6MTc3ODY4MTE3N30.2wJt2Nwv3RN3-FrbsOrl-_1eNbEdWCXLFxtfDDwVBkU"},"message":"User logged in successfully","success":true}%  


 curl -X GET https://api.freeapi.app/api/v1/users/current-user \
  -b cookies.txt
{"statusCode":200,"data":{"_id":"69f7562c15d4cbef4cd7d481","avatar":{"url":"https://via.placeholder.com/200x200.png","localPath":"","_id":"69f7562c15d4cbef4cd7d480"},"username":"demouser","email":"demouser@domain.com","role":"ADMIN","loginType":"EMAIL_PASSWORD","isEmailVerified":false,"createdAt":"2026-05-03T14:05:32.521Z","updatedAt":"2026-05-03T14:06:17.522Z","__v":0},"message":"Current user fetched successfully","success":true}%  



