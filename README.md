# Backend - Secure Student Management System API

A secure Node.js + Express.js backend for Student Management with MongoDB integration, dual-layer encryption architecture, authentication, and CRUD operations.

---

## Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* CryptoJS
* bcryptjs

---

## Features

### Authentication & Security

* Login Authentication
* Password Protection
* Protected User Operations
* Session Termination after Account Deletion
* User-specific Authorization

### Student Management APIs

* Create Student
* Multiple Student Registration
* Get Students
* Update Student
* Delete Student
* Duplicate Email Validation

### Encryption

* Frontend Encryption Layer
* Backend Encryption Layer
* AES Encryption Flow
* Secure MongoDB Data Storage

---

## Environment Variables

Create a `.env` file in the root directory:

PORT=5000
MONGODB_URL=your_mongodb_connection_string
FRONTEND_SECRET_KEY=your_frontend_secret
BACKEND_SECRET_KEY=your_backend_secret

---

## API Routes

### Authentication

POST /login

### Student APIs

POST /insertStudent
GET /students
PUT /updateStudent/:id
DELETE /deleteStudent/:id

---

## 2-Level Encryption Architecture

### Level 1 - Frontend Encryption

Data is encrypted on the frontend before API transmission.

### Level 2 - Backend Encryption

Backend decrypts frontend data, applies second encryption layer, and stores encrypted data into MongoDB.

---

## Data Fetch Flow

### While Fetching Data

1. Backend decrypts database encryption layer
2. Sends encrypted response to frontend
3. Frontend decrypts final layer
4. Displays readable data to user

---

## Authorization Logic

* Users can only update their own account
* Users can only delete their own account
* Account deletion immediately terminates active session access

---

## Installation & Setup

### Install Dependencies

npm install

### Start Backend Server

npm run dev

---

## Backend URL

http://localhost:5000

---

## Database

MongoDB Atlas is used for secure cloud database storage.

---

## Author

Prasad More
