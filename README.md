# 🚀 DevTrack – Fullstack Task Management System

DevTrack is a production-ready full-stack task management application where users can securely manage their personal tasks with authentication, real-time updates, and modern DevOps practices.

---

## 📌 Overview

This project demonstrates a complete software development lifecycle including:

* Fullstack development (Frontend + Backend)
* Authentication system
* Database integration
* API testing
* Containerization using Docker
* CI/CD automation using GitHub Actions

---

## 🔥 Key Features

### 🔐 Authentication

* User Signup & Login
* Secure session handling
* User-specific task access

### 📝 Task Management

* ➕ Create tasks
* 📋 View tasks
* ✅ Mark tasks as completed
* ❌ Delete tasks

### 👤 User-Based Data

* Each user sees only their own tasks
* Data isolation using `user_id`

### 🧪 Testing

* Backend API testing using Jest
* Automated test execution

### 🐳 Docker Support

* Containerized backend
* Runs consistently across environments

### 🔁 CI/CD

* Automated testing using GitHub Actions
* Ensures code quality on every push

---

## 🛠️ Tech Stack

### 💻 Frontend

* React (Vite)

### ⚙️ Backend

* Node.js
* Express.js

### 🗄️ Database & Auth

* Supabase (PostgreSQL + Auth)

### 🧪 Testing

* Jest
* Supertest

### 🐳 DevOps

* Docker
* GitHub Actions

---

## 📂 Project Structure

```
devtrack/
│
├── backend/
│   ├── server.js
│   ├── supabaseClient.js
│   ├── tests/
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/YOUR_USERNAME/devtrack.git
cd devtrack
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🌐 Environment Variables

Create a `.env` file inside `backend/`:

```
SUPABASE_URL=your_project_url
SUPABASE_KEY=your_secret_key
PORT=5000
```

---

## 🧪 API Testing

Run backend tests:

```
cd backend
npm test
```

✔ Tests include:

* GET tasks
* POST tasks
* API validation

---

## 🐳 Docker Setup

### Build Docker Image

```
cd backend
docker build -t devtrack-backend .
```

### Run Container

```
docker run -p 5000:5000 --env-file .env devtrack-backend
```

---

## 🔁 CI/CD Pipeline

Using GitHub Actions:

* Runs tests automatically on every push
* Ensures code stability
* Prevents broken code deployment

---

## 🎯 Learning Outcomes

This project demonstrates:

* Fullstack application development
* REST API design
* Authentication & authorization
* Database integration
* Automated testing
* Containerization with Docker
* CI/CD pipeline setup

---

## 🚀 Future Improvements

* Role-based access control
* Task categories & filters
* Real-time updates
* Deployment (Vercel + Render)
* UI/UX enhancements

---

## 👨‍💻 Author

Rajesh

---

## ⭐ Support

If you found this project useful:

* Give it a ⭐ on GitHub
* Share with others

---

## 📣 Final Note
<img width="953" height="506" alt="docker" src="https://github.com/user-attachments/assets/448728ee-f15f-4f8f-8c58-b1e8e9c85636" />
<img width="958" height="416" alt="supabase" src="https://github.com/user-attachments/assets/65e6c543-aaa9-4e66-9017-d1c87d5e8620" />

This project is built with a focus on real-world development practices and demonstrates strong fullstack and DevOps capabilities suitable for software engineering roles.
