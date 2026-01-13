# MERN Stack Assessment

This repository contains my solutions for the MERN stack assessment.  
The project demonstrates frontend, backend, authentication, state management, and MongoDB aggregation concepts.

---

##  Tech Stack
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Material UI

---

##  Features Implemented

### 1️ Dynamic User Search (React)
- Fetches users from JSONPlaceholder API
- Real-time filtering by name and email
- No UI flickering

### 2️ Secure API Endpoint (Express)
- POST `/api/data`
- Validates email and password
- Proper status codes and messages

### 3️ JWT Authentication
- Login API generates JWT token
- Protected routes secured using middleware
- Token passed via Authorization header

### 4️ Multi-Step Registration Form
- Built with React Context API
- Step 1: Profile
- Step 2: Experience
- Data persists when navigating between steps
- Final submission logs full object

### 5️ MongoDB Schema Design
- Task Management schema with:
  - Title
  - Description
  - Status (Pending, In-Progress, Completed)
  - User reference

### 6️ MongoDB Aggregation
- Calculates total revenue per category
- Filters orders with quantity > 5
- Uses `$match`, `$group`, `$multiply`

---

##  How to Run the Project

### Backend
```bash
cd mern-assessment/backend

### Fronted
cd frontend
npm install
npm start

npm install
npm run dev
