# 📖 MeritFlow - Student Achievement Management System

MeritFlow is a premium, modern portal designed to manage and verify student extracurricular achievements with high-end light-mode aesthetics and verification protocols.

## 📋 Prerequisites

Ensure you have the following installed on your system:

1.  **Node.js (v18+)** & **npm**: Required for the frontend interface.
    - [Download Node.js](https://nodejs.org/)
2.  **Java JDK 21+**: Required for the backend Spring Boot server.
    - [Download OpenJDK](https://jdk.java.net/21/)
3.  **Apache Maven**: Required to build and run the backend.
    - [Download Maven](https://maven.apache.org/download.cgi)

---

## 🚀 Local Setup Guide

### 1. Launch the Backend (Spring Boot Server)
The backend handles the data, authentication, and verification logic.
1. Open a terminal and go to the `backend` folder:
   ```bash
   cd backend
   ```
2. Build and start the server:
   ```bash
   mvn spring-boot:run
   ```
3. The backend will be active at: `http://localhost:8082`

### 2. Launch the Frontend (Angular UI)
The frontend provides the premium, animated user interface.
1. Open a **new** terminal window and go to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (only required the first time):
   ```bash
   npm install
   ```
3. Start the UI:
   ```bash
   npm run dev
   ```
4. Access the application at: **[http://localhost:3001](http://localhost:3001)**

---

## 🌐 Verification Nodes & Tools
- **Main Portal**: [http://localhost:3001](http://localhost:3001)
- **H2 Console (Database)**: [http://localhost:8082/h2-console](http://localhost:8082/h2-console)
  - **JDBC URL**: `jdbc:h2:mem:meritflowdb`
  - **Username**: `sa`
  - **Password**: `password`

---

## 🛠 Features
- **Premium Mesh Background**: Animated light-mode aesthetics.
- **Glassmorphism UI**: High-end frosted glass components.
- **AI Career Advisor**: Integrated analysis of student achievements.
- **Verification Protocol**: Cryptographically signed achievement recording.
