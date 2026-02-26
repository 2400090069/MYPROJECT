# MeritFlow Portal - Executive Setup Guide

This document provides technical instructions for deploying the MeritFlow Student Achievement Portal in a local development environment for previewing and testing.

## 📦 Project Structure
- **/backend**: Java Spring Boot application (REST API & Persistence)
- **/frontend**: Angular application (MeritFlow UI)

## 🔧 System Requirements
| Tool | Version | Purpose |
| :--- | :--- | :--- |
| **Java JDK** | 21+ | Backend Execution |
| **Maven** | 3.9+ | Build Management |
| **Node.js** | 18+ (LTS) | Frontend Execution |
| **npm** | 10+ | Package Management |

---

## 🚀 Deployment Steps

### Phase 1: Initialize Backend Node
The backend must be started first to handle incoming authentication and data requests.

1.  Navigate to the `/backend` directory.
2.  Execute the following command to compile and run the Spring Boot server:
    ```bash
    mvn spring-boot:run
    ```
3.  **Status Check:** The backend is ready when you see `Started PortalApplication` in the logs.
    *   *Port:* `8082`

### Phase 2: Initialize UI Layer
The frontend provides the premium visual experience and interaction logic.

1.  Navigate to the `/frontend` directory.
2.  Install the core framework and UI dependencies:
    ```bash
    npm install
    ```
3.  Launch the development server:
    ```bash
    npm run dev
    ```
4.  **Status Check:** The UI is ready when the console displays `Local: http://localhost:3001`.

---

## 🔑 Access Credentials

### Application Preview
- **URL:** [http://localhost:3001](http://localhost:3001)

### Database Management (H2 Console)
For inspecting live achievement records and student data:
- **URL:** [http://localhost:8082/h2-console](http://localhost:8082/h2-console)
- **JDBC URL:** `jdbc:h2:mem:meritflowdb`
- **Authentication:** 
  - User: `sa`
  - Password: `password`

---

## 💡 Quick Tips for the Client
- **Animations**: The app uses high-performance particles and CSS mesh gradients; ensure the browser is up-to-date for the best visual experience.
- **Data Persistence**: The current configuration uses an In-Memory H2 database. Data will reset if the backend server is restarted.
- **Rebranding**: The branding is now fully "MeritFlow" with custom emerald accents and Slate-based high-contrast typography.
