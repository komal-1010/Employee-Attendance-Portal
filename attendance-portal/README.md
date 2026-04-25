# Employee Attendance Portal

A full-stack web application for managing employee attendance and leave workflows with role-based access control.

---

##  Tech Stack

**Frontend**

* React.js (Vite)
* Axios
* React Router

**Backend**

* Node.js
* Express.js
* Sequelize ORM

**Database**

* PostgreSQL

**Authentication**

* JWT (15-minute expiry)

---

##  Features

###  Roles Supported

* Employee
* Manager
* HR

---

###  Authentication

* Login with email & password
* JWT-based authentication
* Token expires after **15 minutes of inactivity**
* Protected routes (backend enforced)

---

###  Attendance

* Check-in / Check-out (Employee & Manager only)
* One check-in per day restriction
* Stores date, check-in, check-out

---

###  Leave Management

* Apply for leave (Employee & Manager)
* View leave history
* Manager can:

  * Approve / Reject leave


##  Setup Instructions

---

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
DB_NAME=attendance_db
DB_USER=postgres
DB_PASS=Komal@123
DB_HOST=127.0.0.1
JWT_SECRET=supersecret
```

---

### 🗄️ Database Setup (PostgreSQL)

1. Create database:

```sql
CREATE DATABASE attendance_db;
```

2. Run server (auto sync models):

```bash
node server.js
```

---

###  Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Test Users

> Password for all users: **123456**

| Role     | Email                                       |
| -------- | ------------------------------------------- |
| HR       | hr@test.com          |
| Manager  | manager@test.com |
| Employee | emp@test.com         |

---

##  API Base URL

```
http://localhost:5000/api
```

---

## Auth Flow

1. Login -> receive JWT token
2. Store token in localStorage
3. Send token in header:

```
Authorization: Bearer <token>
```

4. Token expires after 15 minutes



##  Sample API Endpoints

### Auth

```
POST /api/auth/login
```

### Attendance

```
POST /api/attendance/check-in
POST /api/attendance/check-out
```

### Leave

```
POST /api/leave
GET /api/leave/pending
POST /api/leave/action/:id
```
