# 🔐 Email OTP Authentication System

A secure authentication system built with **Node.js**, **Express.js**, and **MongoDB**. It provides user registration, email verification using OTP, secure login with JWT, and protected routes.

---

## 📌 Features

- User Registration
- Email OTP Verification
- Resend OTP
- User Login
- JWT Authentication
- Protected Routes
- Password Hashing with bcrypt
- Logout
- MongoDB Integration
- RESTful APIs
- Input Validation
- Error Handling

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- Nodemailer
- dotenv
- Cookie Parser

---

## 📂 Project Structure

```text
AUTHENTICATION/
│
├── src/
│   ├── controllers/
│   │   └── auth.controller.js
│   │
│   ├── db/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── auth.route.js
│   │   └── post.route.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

# ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/email-otp-authentication.git
```

### Go to Project Folder

```bash
cd email-otp-authentication
```

### Install Packages

```bash
npm install
```

### Create .env File

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_app_password
```

### Start Server

```bash
npm run dev
```

or

```bash
npm start
```

---

# 🔑 API Endpoints

## Register User

```http
POST /api/auth/register
```

### Request Body

```json
{
  "username": "Rashid",
  "email": "rashid@gmail.com",
  "password": "password123"
}
```

---

## Verify OTP

```http
POST /api/auth/verify-otp
```

### Request Body

```json
{
  "email": "rashid@gmail.com",
  "otp": "123456"
}
```

---

## Resend OTP

```http
POST /api/auth/resend-otp
```

### Request Body

```json
{
  "email": "rashid@gmail.com"
}
```

---

## Login

```http
POST /api/auth/login
```

### Request Body

```json
{
  "email": "rashid@gmail.com",
  "password": "password123"
}
```

---

## Get Profile

```http
GET /api/auth/profile
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## Logout

```http
POST /api/auth/logout
```

---

# 🔄 Authentication Flow

1. User registers with username, email, and password.
2. Password is hashed using **bcrypt** before being stored.
3. A **6-digit OTP** is generated.
4. OTP is sent to the user's email using **Nodemailer**.
5. User verifies the OTP.
6. Email is marked as verified.
7. User logs in with email and password.
8. A JWT token is generated.
9. Protected routes validate the JWT before granting access.
10. User can securely log out.

---

# 🔒 Security Features

- Password Hashing (bcrypt)
- JWT Authentication
- Email OTP Verification
- OTP Expiration
- Protected Routes
- Environment Variables
- Secure Cookies (Optional)
- Input Validation
- Error Handling

---

# 📦 Dependencies

```json
{
  "bcrypt": "^5.x",
  "cookie-parser": "^1.x",
  "dotenv": "^16.x",
  "express": "^5.x",
  "jsonwebtoken": "^9.x",
  "mongoose": "^8.x",
  "nodemailer": "^7.x"
}
```

---

# 🚀 Future Improvements

- Password Reset via OTP
- Google Authentication
- GitHub Authentication
- Two-Factor Authentication (2FA)
- Refresh Tokens
- Rate Limiting
- Account Lockout
- Email Templates
- Docker Support
- Unit Testing

---

# 👨‍💻 Author

**Muhammad Rashid Khan**

**Role:** Full Stack MERN Developer

# ⭐ Support

If you found this project helpful, don't forget to ⭐ the repository and share your feedback.

Happy Coding! 🚀
