# Backend - Student Management System

## Tech Stack
Node.js, Express.js, TypeScript, MongoDB, Mongoose

---

## Features
- Student CRUD APIs
- MongoDB database integration
- 2-level encryption system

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