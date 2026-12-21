# RedHope — Blood Donation Application (Backend)

RedHope Backend is the server-side application of the RedHope blood donation platform. It provides REST APIs for authentication-related authorization, donor management, blood donation requests, funding, donor search, and the AI-powered chatbot.

## 🚀 Technologies & NPM Packages Used

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JOSE
- Zod
- Stripe
- Google Gemini AI
- Helmet
- CORS
- dotenv

### Development Tools
- tsx
- nodemon
- TypeScript

## ✨ Key Features

### 1. REST API
Provides structured REST APIs for the frontend application, organized using a modular backend architecture.

### 2. Authentication & Authorization
Verifies JWT tokens to protect private API endpoints and implements role-based access control for Donors, Volunteers, and Admins.

### 3. User Management
Supports user-related operations, profile management, role management, and account status management.

### 4. Blood Donation Request Management
Provides APIs to create, retrieve, update, delete, and manage blood donation requests with appropriate ownership and role permissions.

### 5. Donor Search
Supports donor searching and filtering by blood group, district, and upazila.

### 6. Funding & Stripe Integration
Integrates Stripe for secure online payments and maintains funding records after successful payment verification.

### 7. Dashboard Statistics
Provides statistics for users, funding, and blood donation requests to support dashboard data visualization.

### 8. AI-Powered Blood Donation Chatbot
Integrates Google Gemini AI to answer general blood donation questions about eligibility, preparation, the donation process, and aftercare.

### 9. Data Validation & Security
Uses Zod for request validation, Helmet for HTTP security headers, and CORS for controlled frontend-backend communication.

## 📌 Project Purpose

The backend powers the RedHope blood donation platform by providing secure APIs, database operations, payment processing, donor search, and AI chatbot functionality. It ensures that application data and user actions are handled according to the assigned roles and permissions.

## 🔗 API Server

Production API URL: Pending deployment.

## 🔗 Frontend Repository

https://github.com/fjfahim74/red_hope_client