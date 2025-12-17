# Collabflow 🚀

## Intelligent Project & Task Coordination System

Collabflow is a **full‑stack collaborative project and task management platform** designed to streamline teamwork, improve visibility, and enhance operational efficiency. It provides structured workflows, real‑time collaboration, and analytics dashboards with **secure role‑based access control (RBAC)**.

---

## ✨ Key Features

* 🔐 **Secure Authentication & RBAC** – JWT‑based authentication with role‑based permissions
* 📁 **Project Management** – Create, update, and manage projects efficiently
* ✅ **Task & Subtask Tracking** – Hierarchical task management with real‑time updates
* 👥 **Team Collaboration** – Invite collaborators and manage team roles
* 📊 **Analytics Dashboard** – Visual insights into project progress and workload
* ⚡ **RESTful APIs** – Clean, scalable backend API architecture
* 🌐 **Modern UI** – Responsive React interface built with Vite

---

## 🛠 Tech Stack

### Frontend

* **React.js** (Vite)
* JavaScript (ES6+)
* CSS
* REST API Integration

### Backend

* **Node.js**
* **Express.js**
* REST APIs
* JWT Authentication

### Database

* **MySQL**

### Tools & Libraries

* bcrypt / bcryptjs
* jsonwebtoken
* mysql2
* body‑parser, cors

---

## 📂 Project Structure

```
collabflow/
│
├── backend/
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Business logic
│   │   ├── middleware/    # Auth & RBAC middleware
│   │   ├── models/        # MySQL models
│   │   ├── routes/        # API routes
│   │   └── index.js       # Server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/           # API service layers
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── assets/        # Static assets
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

* Node.js (v16+ recommended)
* MySQL
* Git

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sriharsan/collabflow.git
cd collabflow
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=collabflow
JWT_SECRET=your_secret_key
```

Start backend server:

```bash
npm start
```

Backend runs on: `http://localhost:5000`

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🔗 API Modules

* `/auth` – User authentication & authorization
* `/projects` – Project management
* `/tasks` – Task operations
* `/subtasks` – Subtask handling
* `/collab` – Collaboration & team management

---

## 🧪 Usage

1. Sign up / Log in
2. Create a project
3. Add tasks and subtasks
4. Invite collaborators
5. Track progress via dashboard

---

## 🔒 Security

* Password hashing using **bcrypt**
* JWT‑based authentication
* Role‑based access control (RBAC)
* Secure API endpoints

---

## 📌 Skills Demonstrated

* REST APIs
* React.js
* Node.js
* MySQL
* JavaScript
* Backend Architecture
* Full‑Stack Development

---

## 📈 Project Type

* **Personal / Academic Full‑Stack Project**
* Built to demonstrate real‑world collaboration systems

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👤 Author

**Sriharsan Buttan Suresh**
GitHub: [https://github.com/Sriharsan](https://github.com/Sriharsan)

---

## 🚀 Future Enhancements (Roadmap)

* 🔔 Real-time notifications (WebSockets)
* 📅 Calendar & deadline integration
* 🧠 AI-assisted task prioritization
* 📈 Advanced analytics & reports
* ☁️ Cloud deployment (Docker + CI/CD)

---

## 🧩 Environment Variables

Make sure the following environment variables are configured:

```
DB_HOST
DB_USER
DB_PASSWORD
DB_NAME
JWT_SECRET
```

⭐ If you like this project, give it a star!
