-- Create Users Table
CREATE TABLE "Users" (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(20),
    "managerId" INTEGER,
    "isActive" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Attendance Table
CREATE TABLE "Attendances" (
    id SERIAL PRIMARY KEY,
    "userId" INTEGER REFERENCES "Users"(id),
    date DATE,
    "checkIn" TIMESTAMP,
    "checkOut" TIMESTAMP,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create LeaveRequests Table
CREATE TABLE "LeaveRequests" (
    id SERIAL PRIMARY KEY,
    "userId" INTEGER REFERENCES "Users"(id),
    "leaveType" VARCHAR(50),
    "startDate" DATE,
    "endDate" DATE,
    reason TEXT,
    status VARCHAR(20) DEFAULT 'PENDING',
    remark TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Users (password = 123456 hashed)

INSERT INTO "Users" (name, email, password, role)
VALUES
('HR User', 'hr@test.com', '$2a$10$7QJQ0p9bZc2Q9kGqQp7l1uFq9tYzZqFZ5u3y8WQk6l6ZpF3cZ7l7K', 'HR'),
('Manager User', 'manager@test.com', '$2a$10$7QJQ0p9bZc2Q9kGqQp7l1uFq9tYzZqFZ5u3y8WQk6l6ZpF3cZ7l7K', 'MANAGER'),
('Employee User', 'emp@test.com', '$2a$10$7QJQ0p9bZc2Q9kGqQp7l1uFq9tYzZqFZ5u3y8WQk6l6ZpF3cZ7l7K', 'EMPLOYEE');