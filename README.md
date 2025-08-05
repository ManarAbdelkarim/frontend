# BeautyBook - Frontend

This is the frontend for the BeautyBook platform. It provides a dashboard for managing appointments, staff, and services.

## ✨ Features

-   Dashboard with pagination & search capabilities.
-   Login system with JWT authentication.
-   Full management of appointments, staff, and services.
-   Multilingual support using `next-intl`.
-   Soft delete and data restoration functionality.

## 🛠️ Tech Stack

-   [Next.js](https://nextjs.org/)
-   [React](https://reactjs.org/)
-   [Axios](https://axios-http.com/)
-   [Redux](https://redux.js.org/)
-   [Tailwind CSS](https://tailwindcss.com/)
-   JWT Authentication
-   [next-intl](https://next-intl-docs.vercel.app/) (for i18n)

## 📁 Folder Structure
pages/
├── auth/
├── dashboard/
├── appointments/
├── staff/
└── index.tsx



---

## 🚀 Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [npm](https://www.npmjs.com/)

### 1. Setup Environment Variables

Create a new file named `.env` in the project root and add the following variable:

```env```
NEXT_PUBLIC_API_URL=http://localhost:5000/api

2. Install Dependencies & Run
Bash

# Install dependencies
npm install

# Run the development server
npm run dev

3. Access the Application
Once the server is running, open your browser and navigate to:
http://localhost:3000

🐳 Running with Docker
This guide explains how to build and run the frontend application using Docker.

Prerequisites
Docker installed on your machine.

Steps to Run
Build and Start the Container

From the project root directory (where your Dockerfile and docker-compose.yml are located), run the following command:
```bash
docker-compose up --build
```

Access the Application

Open your browser and navigate to:
http://localhost:3000

Stop the Container

To stop the application, run the following command:
```bash
docker-compose down
```
## 🔐 Admin Login
Use the admin credentials seeded from the backend to log in:

Email: admin@beautybook.com

Password: admin123