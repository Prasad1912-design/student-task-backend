# Backend - Student Management System

## Tech Stack
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- bcrypt
- CryptoJS

---

## Environment Variables

Create a `.env` file:

PORT=
MONGODB_URL=
FRONTEND_SECRET_KEY=
BACKEND_SECRET_KEY=


---

## Features
- Student CRUD APIs
- MongoDB database integration
- 2-level encryption system
- Student Registration
- Multiple Student Registration
- Login Authentication
- Password Hashing using bcrypt
- Duplicate Email Validation
- MongoDB Integration

---

## API Routes

- POST /insertStudent → Create student
- GET /students → Get all students
- PUT /updateStudent/:id → Update student
- DELETE /deleteStudent/:id → Delete student

---

## 🔐 Encryption Flow (2-Level)

### Step 1 (Frontend)
Data is encrypted using AES before sending to backend.

### Step 2 (Backend)
- Backend decrypts first layer
- Applies second encryption layer
- Stores encrypted data in MongoDB

### On Fetch:
- Backend decrypts second layer
- Sends encrypted data to frontend
- Frontend decrypts final layer

---

## 🚀 How to Run

npm install  
npm run dev